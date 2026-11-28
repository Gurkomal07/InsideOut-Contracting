import { cn } from "@/lib/utils"

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"

const variants = {
  primary: "bg-amber-600 text-white shadow-sm hover:bg-amber-700 hover:shadow-md",
  secondary: "bg-white text-slate-900 ring-1 ring-slate-300 hover:bg-slate-100",
  ghost: "bg-transparent text-white ring-1 ring-white/30 hover:bg-white/10",
  dark: "bg-slate-900 text-white shadow-sm hover:bg-slate-800 hover:shadow-md",
} as const

export type ButtonVariant = keyof typeof variants

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className)
}
