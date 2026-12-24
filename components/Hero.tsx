import { getSite, getSocials } from '@/lib/content'
import AskButton from './AskButton'
import { assistantEnabled } from '@/lib/assistant/config'
import SlamViewport from './SlamViewport'
import { simLabels } from '@/lib/simLabels'
import { outbound } from '@/lib/links'
import { localePath, t, type Locale } from '@/lib/locale'

/** Who I am, what I do and how to reach me, then the simulation. */
export default async function Hero({ locale = 'en' }: { locale?: Locale }) {
  const [site, socials] = await Promise.all([getSite(locale), getSocials(locale)])
  const profiles = socials.filter((s) => ['github', 'linkedin'].includes(s.platform))

  return (
    <section id="top">
      <div className="mx-auto grid max-w-page gap-x-14 gap-y-12 px-6 pb-20 pt-28 md:pb-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-32">
        <div className="on-band min-w-0">
          <h1 className="font-display t-hero">{site.name}</h1>
          <p className="t-lead mt-2 text-muted">{site.role}</p>
          <p className="t-lead mt-8 text-body">{site.tagline}</p>
          {site.workPreference && <p className="mt-5 text-body">{site.workPreference}.</p>}

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            {site.resumeUrl && (
              <a href={site.resumeUrl} className="btn-primary rounded-md px-5 py-2.5 font-medium">
                {t(locale, 'downloadCv')}
              </a>
            )}
            {profiles.map((s) => (
              <a key={s.href} {...outbound(s.href)} className="ed-link py-1">
                {s.label}
              </a>
            ))}
            {assistantEnabled() && <AskButton label={t(locale, 'askOpen')} />}
          </div>
          <p className="mt-5">
            <a href={`mailto:${site.email}`} className="ed-link py-1" dir="ltr">
              {site.email}
            </a>
          </p>
        </div>

        <figure className="min-w-0 self-start">
          <div data-print-hide>
            <SlamViewport labels={simLabels(locale)} />
          </div>
          <figcaption className="on-band mt-3 text-sm">
            {t(locale, 'simCaption')}{' '}
            <a href={localePath(locale, '/demo')} className="ed-link text-text">
              {t(locale, 'tryDemo')}
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
