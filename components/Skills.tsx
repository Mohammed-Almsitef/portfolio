import Link from 'next/link'
import { getProjects, getSkillGroups } from '@/lib/content'
import Section, { Row } from './Section'
import { localePath, t, type Locale } from '@/lib/locale'

export default async function Skills({ title, locale = 'en' }: { title: string; locale?: Locale }) {
  const [groups, projects] = await Promise.all([getSkillGroups(locale), getProjects(locale)])
  // Only visible projects can be linked, and in their manager order.
  const bySlug = new Map(projects.map((p) => [p.slug, p]))

  return (
    <Section id="skills" title={title}>
      <ul className="space-y-8">
        {groups.map((g) => {
          const evidence = g.projects.map((s) => bySlug.get(s)).filter((p) => p !== undefined)
          return (
            <li key={g.title}>
              <Row side={<h3 className="font-display t-4">{g.title}</h3>}>
                <p className="max-w-2xl leading-relaxed text-body">{g.items.join(locale === 'ar' ? '، ' : ', ')}</p>
                {evidence.length > 0 && (
                  <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
                    <span>{t(locale, 'usedIn')}</span>
                    {evidence.map((p) => (
                      <Link key={p.slug} href={localePath(locale, `/projects/${p.slug}`)} className="ed-link">
                        {p.shortTitle}
                      </Link>
                    ))}
                  </p>
                )}
              </Row>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
