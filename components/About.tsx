import { getAbout, getContact, getSite } from '@/lib/content'
import AboutPhoto from './AboutPhoto'
import Section from './Section'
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
      <div className="grid items-start gap-12 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-16">
        {/* Set in the manager under About. Hidden entirely if none is set. */}
        {about.photo && (
          <div className="mx-auto lg:mx-0">
            <AboutPhoto
              src={about.photo}
              alt={site.name}
              onPhones={about.photoOnPhones}
            />
          </div>
        )}

        <div>
          <div className="max-w-2xl space-y-5">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 't-3 font-medium tracking-[-0.02em] text-text'
                    : 'leading-relaxed text-body md:text-[1.0625rem]'
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>

      {facts.length > 0 && (
        <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-border pt-6 sm:grid-cols-2 xl:grid-cols-4">
          {facts.map((f) => (
            <div key={f.k}>
              <dt className="text-sm text-muted">{f.k}</dt>
              <dd className="mt-1 font-medium">{f.v}</dd>
            </div>
          ))}
        </dl>
      )}
    </Section>
  )
}
