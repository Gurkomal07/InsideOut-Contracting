import { appendFile, open, stat, unlink, type FileHandle } from "node:fs/promises"
import path from "node:path"

import type { QuoteMailLead } from "@/lib/quote-mail"

const HEADER = "received_at,name,email,phone,community,services,details"

export function leadsCsvPath(): string {
  const requested = process.env.LEADS_CSV?.trim() || "leads.csv"
  const base = path.basename(requested)
  const name = base && base !== "." && base !== ".." ? base : "leads.csv"
  return path.resolve(/* turbopackIgnore: true */ process.cwd(), name)
}

function csvCell(value: string): string {
  let cell = value.replace(/\r\n/g, "\n").replace(/\r/g, "\n")
  if (/^[=+\-@]/.test(cell)) cell = `'${cell}`
  if (/[",\n]/.test(cell)) return `"${cell.replaceAll('"', '""')}"`
  return cell
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function clearStaleLock(lockPath: string) {
  try {
    const info = await stat(lockPath)
    if (Date.now() - info.mtimeMs > 15_000) await unlink(lockPath)
  } catch {
    // The lock disappeared while we were waiting.
  }
}

async function withLock<T>(lockPath: string, task: () => Promise<T>): Promise<T> {
  const deadline = Date.now() + 10_000
  for (;;) {
    let handle: FileHandle
    try {
      handle = await open(lockPath, "wx")
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code
      if (code !== "EEXIST") throw error
      if (Date.now() > deadline) throw new Error("Timed out waiting to write leads.csv")
      await clearStaleLock(lockPath)
      await delay(40)
      continue
    }

    try {
      return await task()
    } finally {
      await handle.close()
      await unlink(lockPath).catch(() => undefined)
    }
  }
}

export async function appendQuoteLead(lead: QuoteMailLead): Promise<void> {
  const filePath = leadsCsvPath()
  const publicDir = path.resolve(process.cwd(), "public")
  if (filePath === publicDir || filePath.startsWith(publicDir + path.sep)) {
    throw new Error("leads.csv must stay at the project root")
  }

  const receivedAt = new Date().toISOString()
  const line = [
    receivedAt,
    lead.name,
    lead.email,
    lead.phone,
    lead.community,
    lead.services,
    lead.details,
  ]
    .map(csvCell)
    .join(",")

  await withLock(`${filePath}.lock`, async () => {
    let needsHeader = true
    try {
      const info = await stat(filePath)
      needsHeader = info.size === 0
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code
      if (code !== "ENOENT") throw error
    }
    const body = `${needsHeader ? `${HEADER}\n` : ""}${line}\n`
    await appendFile(filePath, body, "utf8")
  })
}
