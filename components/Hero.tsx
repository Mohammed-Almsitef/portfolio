import { getAbout, getExperience, getSite } from '@/lib/content'
import AskButton from './AskButton'
import { assistantEnabled } from '@/lib/assistant/config'
import CountUp from './CountUp'
import SlamViewport from './SlamViewport'
import { simLabels } from '@/lib/simLabels'
import { localePath, t, type Locale } from '@/lib/locale'

/**
 * Editorial hero: the name set large in the serif, the role in italic, the
 * claim and actions beneath, and the live robot demo presented as a captioned
 * figure — evidence, not decoration.
 *
 * No scroll reveal here (it is the first paint); `.hero-in` only moves.
 */
export default async function Hero({ locale = 'en' }: { locale?: Locale }) {
  const [site, jobs, about] = await Promise.all([
    getSite(locale),
    getExperience(locale),
    getAbout(locale),
  ])
  const current = jobs[0]
  const labels = simLabels(locale)

  return (
    <section id="top" className="band relative">
      {/* Text and robot side by side on a laptop, both above the fold; on a
          phone the robot follows the buttons, and the figures come last. */}
      <div className="mx-auto grid max-w-page gap-x-14 gap-y-10 px-6 pb-14 pt-28 md:pb-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-32">
        <div className="min-w-0">
          {current && (
            <p className="hero-in flex items-start gap-x-2 text-sm text-muted">
              {/* Centred on the first line, however many lines the job title takes. */}
              <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-[rgb(var(--tone-status))]" aria-hidden="true" />
              <span>
                {t(locale, 'currently')} {current.role} {t(locale, 'at')} {current.company}
              </span>
            </p>
          )}
          {/* Its own line, so a wrap never strands a separator. */}
          {site.workPreference && (
            <p className="hero-in mt-1 ps-3.5 text-sm text-muted">{site.workPreference}</p>
          )}

          <h1
            className="hero-in font-display t-hero mt-6"
            style={{ '--d': '60ms' } as React.CSSProperties}
          >
            {site.name}
          </h1>
          <p
            className="hero-in t-3 mt-4 font-medium text-muted"
            style={{ '--d': '100ms' } as React.CSSProperties}
          >
            {site.role}
          </p>

          <div className="hero-in mt-7" style={{ '--d': '160ms' } as React.CSSProperties}>
            <p className="t-lead text-body">{site.tagline}</p>

            {/* One primary action, the CV beside it, contact as a quiet link. */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary flex-1 whitespace-nowrap rounded-full px-5 py-3 text-center text-sm font-medium sm:flex-none sm:px-6">
                {t(locale, 'viewMyWork')}
              </a>
              {site.resumeUrl && (
                <a
                  href={site.resumeUrl}
                  className="btn-ghost inline-flex flex-1 whitespace-nowrap items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium sm:flex-none sm:px-5"
                >
                  {t(locale, 'downloadCv')}
                  <span className="hidden text-xs text-muted sm:inline">{t(locale, 'cvMeta')}</span>
                </a>
              )}
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a href="#contact" className="ed-link py-1 font-medium text-body">
                {t(locale, 'getInTouch')}
              </a>
              {assistantEnabled() && <AskButton label={t(locale, 'askOpen')} />}
            </p>
          </div>
        </div>

        <figure className="hero-in min-w-0 self-start lg:col-start-2 lg:row-span-2 lg:row-start-1" style={{ '--d': '220ms' } as React.CSSProperties}>
          <div data-print-hide className="paper">
            <SlamViewport labels={labels} />
          </div>
          <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted">
            <span className="font-display text-base italic text-text">Fig. 1</span>
            <span>{t(locale, 'simCaption')}</span>
            <a href={localePath(locale, '/demo')} className="ed-link font-medium text-text">
              {t(locale, 'tryDemo')}
            </a>
          </figcaption>
        </figure>

        {/* Proof, as a fact strip. Edited under About → Headline figures. */}
        {about.stats.length > 0 && (
          <dl className="grid grid-cols-3 border-t border-border">
            {about.stats.map((st) => (
              <div key={st.label} className="border-e border-border py-5 pe-4 last:border-e-0 [&:not(:first-child)]:ps-4">
                <dd dir="ltr" className="font-display t-1 w-fit tabular-nums">
                  <CountUp value={st.value} />
                </dd>
                <dt className="mt-2 text-sm leading-snug text-muted">{st.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
