/**
 * A case-study flow diagram: stages in order, joined by arrows. A row on wide
 * screens, a column on phones, mirrored for Arabic. Plain HTML rather than an
 * image, so it stays sharp, themeable, translatable and readable by screen
 * readers as an ordered list.
 */
export default function FlowDiagram({
  title,
  stages,
  note,
}: {
  title: string
  stages: { label: string; detail: string[] }[]
  note?: string
}) {
  return (
    <figure className="not-prose my-8">
      <figcaption className="mb-4 font-semibold tracking-tight">{title}</figcaption>
      <ol className="flex flex-col items-stretch gap-0 lg:flex-row">
        {stages.map((st, i) => (
          <li key={i} className="flex flex-col items-stretch lg:min-w-0 lg:flex-1 lg:flex-row">
            <div className="rounded-lg border border-border bg-surface p-4 lg:flex-1">
              <p className="font-semibold leading-snug tracking-tight">{st.label}</p>
              {st.detail.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm leading-snug text-muted">
                  {st.detail.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
            </div>
            {i < stages.length - 1 && (
              <span
                aria-hidden="true"
                className="flex shrink-0 items-center justify-center py-1.5 text-muted lg:px-1 lg:py-0"
              >
                <svg viewBox="0 0 24 24" className="size-4 rotate-90 lg:rotate-0 rtl:lg:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </span>
            )}
          </li>
        ))}
      </ol>
      {note && <p className="mt-5 text-sm leading-relaxed text-muted">{note}</p>}
    </figure>
  )
}
