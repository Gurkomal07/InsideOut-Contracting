"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

export type FaqLink = { phrase: string; href: string }

function answerWithLink(answer: string, link?: FaqLink): ReactNode {
  if (!link) return answer
  const index = answer.indexOf(link.phrase)
  if (index < 0) return answer

  return (
    <>
      {answer.slice(0, index)}
      <Link
        href={link.href}
        className="font-semibold text-amber-800 underline decoration-amber-300 underline-offset-2 hover:text-amber-900"
      >
        {link.phrase}
      </Link>
      {answer.slice(index + link.phrase.length)}
    </>
  )
}

export function FaqAccordion({
  items,
  idPrefix = "faq",
}: {
  items: readonly { question: string; answer: string; link?: FaqLink }[]
  idPrefix?: string
}) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((item, index) => {
        const isOpen = open === index
        const panelId = `${idPrefix}-panel-${index}`
        const buttonId = `${idPrefix}-button-${index}`

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                className="group flex min-h-12 w-full items-start justify-between gap-4 rounded-sm py-4 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:items-center sm:py-5"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="font-display text-base font-medium text-pretty text-slate-900 transition group-hover:text-amber-800 sm:text-lg">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-amber-700 transition duration-200 ease-out ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden" inert={isOpen ? undefined : true}>
                <p className="pb-5 pr-8 text-sm leading-7 text-slate-600">
                  {answerWithLink(item.answer, item.link)}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
