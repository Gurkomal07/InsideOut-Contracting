export function SectionHeading({
  eyebrow,
  title,
  text,
  invert = false,
}: {
  eyebrow: string
  title: string
  text?: string
  invert?: boolean
}) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-xs font-semibold tracking-[0.2em] uppercase ${invert ? "text-amber-400" : "text-amber-700"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl ${invert ? "text-white" : "text-slate-900"}`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-4 text-base leading-7 ${invert ? "text-slate-300" : "text-slate-600"}`}>
          {text}
        </p>
      ) : null}
    </div>
  )
}
