import { getEducation, getExperience, getPublications } from '@/lib/content'
import Section, { Row } from './Section'
import { outbound } from '@/lib/links'
import { t, type Locale } from '@/lib/locale'
import { BLOCK_HEADING } from '@/lib/styles'
import ExternalGlyph from './ExternalGlyph'

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className={`${BLOCK_HEADING}`}>{children}</h3>
}

/**
 * A line of the record: what it was, then when.
 *
 * The date follows the label rather than being pushed to the column's far edge,
 * where a wide screen strands it a foot away from what it dates. Baseline
 * alignment keeps the small mono date sitting on the same line as the name even
 * when the label wraps to two.
 */
function Entry({ when, children }: { when: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      {children}
      <span className="text-sm text-muted">{when}</span>
    </li>
  )
}

export default async function Experience({
  title,
  locale = 'en',
}: {
  title: string
  locale?: Locale
}) {
  const [experience, education, publications] = await Promise.all([
    getExperience(locale),
    getEducation(locale),
    getPublications(locale),
  ])

  return (
    <Section id="experience" title={title}>
      <ol className="space-y-14">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`}>
            <Row
              side={
                <>
                  <h3 className="font-display t-4">{job.role}</h3>
                  <p className="mt-1">
                    {job.companyUrl ? (
                      <a {...outbound(job.companyUrl)} className="ed-link">
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </p>
                  <p className="text-muted">{job.period}</p>
                </>
              }
            >
              <ul className="max-w-2xl list-disc space-y-3 ps-5 marker:text-muted">
                {job.highlights.map((h, i) => (
                  <li key={i} className="leading-relaxed text-body">
                    {h}
                  </li>
                ))}
              </ul>
            </Row>
          </li>
        ))}
      </ol>

      {education.length > 0 && (
        <ul className="mt-14 space-y-8">
          {education.map((e) => {
            const [institution, ...rest] = e.school.split(' · ')
            return (
              <li key={e.degree}>
                <Row
                  side={
                    <>
                      <h3 className="font-display t-4">{institution}</h3>
                      <p className="mt-1 text-muted">{e.period}</p>
                    </>
                  }
                >
                  <p>{e.degree}</p>
                  {rest.length > 0 && <p className="mt-1 text-muted">{rest.join(', ')}</p>}
                </Row>
              </li>
            )
          })}
        </ul>
      )}

      {publications.length > 0 && (
        <div className="mt-16">
          <SubHeading>{t(locale, 'publications')}</SubHeading>
          <ul className="space-y-4">
            {publications.map((p) => (
              <Entry key={p.title} when={p.year}>
                <span className="max-w-2xl">
                  <a
                    {...outbound(p.url)}
                    className="tap font-medium underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {p.title} <ExternalGlyph />
                  </a>
                  <span className="block text-sm text-muted">{p.venue}</span>
                </span>
              </Entry>
            ))}
          </ul>
        </div>
      )}

    </Section>
  )
}
