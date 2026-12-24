import Link from 'next/link'
import { getProjects, getSkillGroups, getStrengths } from '@/lib/content'
import Section from './Section'
import { localePath, t, type Locale } from '@/lib/locale'

export default async function Skills({
  title,
  locale = 'en',
}: {
  title: string
  locale?: Locale
}) {
  const [strengths, groups, projects] = await Promise.all([
    getStrengths(locale),
    getSkillGroups(locale),
    getProjects(locale),
  ])
  // Only visible projects can be linked, and in their manager order.
  const bySlug = new Map(projects.map((p) => [p.slug, p]))

  return (
    <Section id="skills" title={title}>
      {/* The strongest first, large; the full list under it for keyword readers. */}
      {strengths.length > 0 && (
        <ul className="mb-14 grid gap-x-10 gap-y-9 sm:grid-cols-2 xl:grid-cols-3">
          {strengths.map((s) => (
            <li key={s.title}>
              <p className="font-display t-3">{s.title}</p>
              <p className="mt-2 text-body">{s.proof}</p>
            </li>
          ))}
        </ul>
      )}

      <dl className="grid gap-x-12 gap-y-10 border-t border-border pt-10 md:grid-cols-2">
        {groups.map((g) => {
          const evidence = g.projects.map((s) => bySlug.get(s)).filter((p) => p !== undefined)
          return (
            <div key={g.title} className="space-y-2">
              <dt className="font-display t-4">{g.title}</dt>
              <dd>
                <p className="leading-relaxed text-body">{g.items.join(' · ')}</p>
                {evidence.length > 0 && (
                  <p className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted">
                    <span>{t(locale, 'usedIn')}</span>
                    {evidence.map((p, i) => (
                      <span key={p.slug}>
                        <Link href={localePath(locale, `/projects/${p.slug}`)} className="ed-link text-text">
                          {p.shortTitle}
                        </Link>
                        {i < evidence.length - 1 && <span aria-hidden="true">,</span>}
                      </span>
                    ))}
                  </p>
                )}
              </dd>
            </div>
          )
        })}
      </dl>
    </Section>
  )
}

