import { getAbout, getContact, getSite } from '@/lib/content'
import AboutPhoto from './AboutPhoto'
import Section, { Row } from './Section'
import { t, type Locale } from '@/lib/locale'

export default async function About({
  title,
  locale = 'en',
}: {
  title: string
  locale?: Locale
}) {
  const [about, site, contact] = await Promise.all([getAbout(locale), getSite(locale), getContact(locale)])

  // Only facts that appear nowhere else on the page: role, education and
  // figures already have their own homes.
  const facts = [
    { k: t(locale, 'factLocation'), v: site.location },
    site.workPreference && { k: t(locale, 'availability'), v: site.workPreference },
    contact.timezone && { k: t(locale, 'timezone'), v: contact.timezone },
    about.languages && { k: t(locale, 'languages'), v: about.languages },
  ].filter(Boolean) as { k: string; v: string }[]

  return (
    <Section id="about" title={title}>
      <Row
        side={
          about.photo && <AboutPhoto src={about.photo} alt={site.name} onPhones={about.photoOnPhones} />
        }
      >
        <div className="max-w-2xl space-y-5">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="t-lead text-body">
              {p}
            </p>
          ))}
        </div>
        <dl className="mt-10 max-w-2xl space-y-2">
          {facts.map((f) => (
            <div key={f.k} className="grid grid-cols-[8rem_1fr] gap-4">
              <dt className="text-muted">{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      </Row>
    </Section>
  )
}
