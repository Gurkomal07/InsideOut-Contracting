import tls from "node:tls"

export type QuoteMailLead = {
  name: string
  email: string
  phone: string
  community: string
  services: string
  details: string
}

export type DeliveryMethod = "sendgrid" | "webhook" | "gmail"

type QuoteMessage = {
  to: string
  subject: string
  text: string
  replyTo?: string
  lead: QuoteMailLead
}

export const QUOTE_EMAIL_NOT_CONFIGURED =
  "Quote email is not configured yet. Please call the office."

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

// Gmail, Yahoo, and Microsoft reject mail that is not sent by them.
// A verified Single Sender on one of these domains is a test, not a live From address.
const FREE_MAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.ca",
  "ymail.com",
  "rocketmail.com",
  "outlook.com",
  "outlook.ca",
  "hotmail.com",
  "hotmail.ca",
  "live.com",
  "live.ca",
  "msn.com",
])

function env(name: string): string {
  return process.env[name]?.trim() ?? ""
}

function oneLine(value: string, max: number): string {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, max)
}

function isPlainEmail(value: string): boolean {
  return EMAIL_RE.test(value)
}

export function configuredDeliveryMethod(): DeliveryMethod | null {
  if (env("SENDGRID_API_KEY")) return "sendgrid"
  if (env("CONTACT_WEBHOOK_URL")) return "webhook"
  if (env("GMAIL_USER") && env("GMAIL_APP_PASSWORD")) return "gmail"
  return null
}

export function presentQuoteLead(lead: QuoteMailLead): QuoteMailLead {
  return {
    name: oneLine(lead.name, 80),
    email: oneLine(lead.email, 254),
    phone: oneLine(lead.phone, 30),
    community: oneLine(lead.community, 80),
    services: oneLine(lead.services, 500),
    details: lead.details.replace(/\u0000/g, "").trim().slice(0, 4000),
  }
}

function buildMessage(lead: QuoteMailLead): QuoteMessage {
  const presented = presentQuoteLead(lead)
  const subject = oneLine(`New quote request: ${presented.name} (${presented.community})`, 200)
  const text = [
    `Name: ${presented.name}`,
    `Email: ${presented.email}`,
    `Phone: ${presented.phone}`,
    `Community: ${presented.community}`,
    `Services: ${presented.services}`,
    `Project details: ${presented.details}`,
  ].join("\n")

  return {
    to: oneLine(env("LEAD_TO_EMAIL"), 254),
    subject,
    text,
    replyTo: isPlainEmail(presented.email) ? presented.email : undefined,
    lead: presented,
  }
}

function copyInbox(): string {
  const copy = oneLine(env("LEAD_COPY_EMAIL"), 254)
  return isPlainEmail(copy) ? copy : ""
}

function emailDomain(address: string): string {
  return address.split("@")[1]?.toLowerCase() ?? ""
}

function isFreeMailbox(address: string): boolean {
  return FREE_MAIL_DOMAINS.has(emailDomain(address))
}

function distinctCopyInbox(primary: string): string {
  const copy = copyInbox()
  if (!copy) return ""
  if (copy.toLowerCase() === primary.toLowerCase()) {
    console.error("quote delivery", {
      warning:
        "LEAD_COPY_EMAIL matches LEAD_TO_EMAIL. A second copy has to go to a different mailbox or a webhook.",
    })
    return ""
  }
  return copy
}

export async function deliverQuoteLead(lead: QuoteMailLead): Promise<void> {
  const method = configuredDeliveryMethod()
  if (!method) throw new Error(QUOTE_EMAIL_NOT_CONFIGURED)

  const message = buildMessage(lead)
  if (!isPlainEmail(message.to)) {
    throw new Error("LEAD_TO_EMAIL is missing or not a valid address")
  }

  const copy = distinctCopyInbox(message.to)
  if (method === "sendgrid") await sendSendGrid(message, copy)
  else if (method === "webhook") await sendWebhook(message)
  else await sendGmail(message, copy)
  console.info("quote delivery", {
    method,
    success: true,
    secondCopy: Boolean(copy) || (method !== "webhook" && Boolean(env("CONTACT_WEBHOOK_URL"))),
  })

  if (method !== "webhook" && env("CONTACT_WEBHOOK_URL")) {
    try {
      await sendWebhook(message)
      console.info("quote delivery", { method: "webhook", role: "copy", success: true })
    } catch (error) {
      console.error("quote delivery", { method: "webhook", role: "copy", success: false, error })
    }
  }
}

async function sendSendGrid(message: QuoteMessage, copy: string): Promise<void> {
  const apiKey = env("SENDGRID_API_KEY")
  const fromEmail = env("LEAD_FROM_EMAIL")
  const fromName = oneLine(env("LEAD_FROM_NAME") || "InsideOut Contracting", 80)
  if (!apiKey || !isPlainEmail(fromEmail)) {
    throw new Error("SendGrid needs SENDGRID_API_KEY and LEAD_FROM_EMAIL")
  }

  if (isFreeMailbox(fromEmail)) {
    console.error("quote delivery", {
      method: "sendgrid",
      warning:
        "LEAD_FROM_EMAIL is a free mailbox. SendGrid is not allowed to send as Gmail, Yahoo, or Microsoft, so the inbox can spam or bounce the notice after this request succeeds. Use that sender only for a test. Authenticate your domain, then set LEAD_FROM_EMAIL to an address on it. Keep the Gmail address as LEAD_TO_EMAIL.",
    })
  }

  const to = [{ email: message.to }]
  if (copy) to.push({ email: copy })

  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{ to, subject: message.subject }],
      from: fromName ? { email: fromEmail, name: fromName } : { email: fromEmail },
      ...(message.replyTo ? { reply_to: { email: message.replyTo } } : {}),
      content: [{ type: "text/plain", value: message.text }],
    }),
    signal: AbortSignal.timeout(15_000),
  })

  if (response.status !== 202) {
    const detail = (await response.text()).slice(0, 500)
    throw new Error(`SendGrid HTTP ${response.status} ${detail}`)
  }
}

async function sendWebhook(message: QuoteMessage): Promise<void> {
  const url = env("CONTACT_WEBHOOK_URL")
  if (!url) throw new Error("CONTACT_WEBHOOK_URL is not configured")

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      subject: message.subject,
      text: message.text,
      lead: message.lead,
    }),
    signal: AbortSignal.timeout(15_000),
  })

  if (!response.ok) {
    const detail = (await response.text()).slice(0, 500)
    throw new Error(`Webhook HTTP ${response.status} ${detail}`)
  }
}

function headerToken(value: string): string {
  if (/^[\t\x20-\x7E]*$/.test(value)) return value
  return `=?UTF-8?B?${Buffer.from(value, "utf8").toString("base64")}?=`
}

function formatFrom(name: string, email: string): string {
  const safeName = oneLine(name, 80)
  if (!safeName) return `<${email}>`
  if (/[^\x20-\x7E]/.test(safeName)) return `${headerToken(safeName)} <${email}>`
  return `"${safeName.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}" <${email}>`
}

function smtpBody(fromName: string, fromEmail: string, message: QuoteMessage): string {
  const lines = [
    `From: ${formatFrom(fromName, fromEmail)}`,
    `To: <${message.to}>`,
  ]
  if (message.replyTo) lines.push(`Reply-To: <${message.replyTo}>`)
  lines.push(
    `Subject: ${headerToken(message.subject)}`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    message.text.replace(/\r\n/g, "\n").replace(/\n/g, "\r\n"),
  )
  return lines
    .join("\r\n")
    .split("\r\n")
    .map((line) => (line.startsWith(".") ? `.${line}` : line))
    .join("\r\n")
}

function takeSmtpResponse(buffer: string): { code: number; text: string; rest: string } | null {
  const lines: string[] = []
  let rest = buffer
  while (rest.length > 0) {
    const end = rest.indexOf("\r\n")
    if (end === -1) return null
    const line = rest.slice(0, end)
    if (!/^\d{3}[ -]/.test(line)) return null
    lines.push(line)
    rest = rest.slice(end + 2)
    if (line[3] === " ") return { code: Number(line.slice(0, 3)), text: lines.join("\n"), rest }
  }
  return null
}

function sendSmtp(commands: { payload: string; expect: number }[]): Promise<void> {
  return new Promise((resolve, reject) => {
    const socket = tls.connect({
      host: "smtp.gmail.com",
      port: 465,
      servername: "smtp.gmail.com",
    })
    let buffer = ""
    let step = -1
    let settled = false

    const fail = (error: Error) => {
      if (settled) return
      settled = true
      socket.destroy()
      reject(error)
    }
    const succeed = () => {
      if (settled) return
      settled = true
      socket.end()
      resolve()
    }

    const onResponse = (code: number, text: string) => {
      if (step === -1) {
        if (code !== 220) {
          fail(new Error(`SMTP greeting ${code} ${text}`))
          return
        }
        step = 0
        socket.write(`${commands[0].payload}\r\n`)
        return
      }

      if (code !== commands[step].expect) {
        fail(new Error(`SMTP ${code} ${text}`))
        return
      }
      step += 1
      if (step >= commands.length) {
        succeed()
        return
      }
      socket.write(`${commands[step].payload}\r\n`)
    }

    socket.setTimeout(20_000, () => fail(new Error("SMTP timed out")))
    socket.on("error", (error) => fail(error))
    socket.on("close", () => {
      if (!settled) fail(new Error("SMTP connection closed"))
    })
    socket.on("data", (chunk: Buffer) => {
      buffer += chunk.toString("utf8")
      for (;;) {
        const parsed = takeSmtpResponse(buffer)
        if (!parsed) break
        buffer = parsed.rest
        onResponse(parsed.code, parsed.text)
        if (settled) break
      }
    })
  })
}

async function sendGmail(message: QuoteMessage, copy: string): Promise<void> {
  const user = env("GMAIL_USER")
  const password = env("GMAIL_APP_PASSWORD").replace(/\s+/g, "")
  const fromEmail = env("LEAD_FROM_EMAIL") || user
  const fromName = oneLine(env("LEAD_FROM_NAME") || "InsideOut Contracting", 80)
  if (!user || !password) throw new Error("Gmail SMTP is not configured")
  if (!isPlainEmail(user) || !isPlainEmail(fromEmail)) {
    throw new Error("Gmail SMTP from address is not usable")
  }

  const data = smtpBody(fromName, fromEmail, message)
  await sendSmtp([
    { payload: "EHLO localhost", expect: 250 },
    { payload: "AUTH LOGIN", expect: 334 },
    { payload: Buffer.from(user, "utf8").toString("base64"), expect: 334 },
    { payload: Buffer.from(password, "utf8").toString("base64"), expect: 235 },
    { payload: `MAIL FROM:<${fromEmail}>`, expect: 250 },
    { payload: `RCPT TO:<${message.to}>`, expect: 250 },
    ...(copy ? [{ payload: `RCPT TO:<${copy}>`, expect: 250 }] : []),
    { payload: "DATA", expect: 354 },
    { payload: `${data}\r\n.`, expect: 250 },
    { payload: "QUIT", expect: 221 },
  ])
}
