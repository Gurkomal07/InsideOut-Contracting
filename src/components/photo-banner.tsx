import type { ReactNode } from "react"
import Image from "next/image"

export function PhotoBanner({
  src,
  alt,
  priority = false,
  className = "",
  children,
}: {
  src: string
  alt: string
  priority?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={`relative overflow-hidden bg-slate-950 text-white ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        unoptimized
        sizes="(min-width: 100rem) 100rem, 100vw"
        className="object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30"
      />
      <div className="relative">{children}</div>
    </div>
  )
}
