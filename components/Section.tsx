/** A page section: a rule, the title, then rows on the shared grid (see Row). */
export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string
  /** Heading text, set per section in the manager. */
  title: string
  /** Optional one-line lead under the heading. */
  intro?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="section scroll-mt-16">
      <div className="mx-auto max-w-page px-6">
        <div className="border-t border-text pb-20 pt-6 md:pb-28">
          <h2 id={`${id}-heading`} className="font-display t-2">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-xl leading-relaxed text-muted">{intro}</p>}
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  )
}

/** Name on the left, detail on the right: the one grid every section uses. */
export function Row({ side, children }: { side: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-12 gap-y-3 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
      <div>{side}</div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}
