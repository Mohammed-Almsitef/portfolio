import Link from 'next/link'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'
import SlamViewport from '@/components/SlamViewport'
import { arabicEnabled, getSite } from '@/lib/content'
import { dir, localePath, t, type Locale } from '@/lib/locale'
import { simLabels } from '@/lib/simLabels'

/**
 * The robot simulation on its own page, large, with a plain explanation of
 * what is running. Shareable on its own.
 */
export default async function DemoPage({ locale }: { locale: Locale }) {
  const [site, hasArabic] = await Promise.all([getSite(locale), arabicEnabled()])
  const steps = [
    ['demoStep1Title', 'demoStep1'],
    ['demoStep2Title', 'demoStep2'],
    ['demoStep3Title', 'demoStep3'],
    ['demoStep4Title', 'demoStep4'],
    ['demoStep5Title', 'demoStep5'],
  ] as const

  return (
    <div dir={dir(locale)} lang={locale}>
      <SiteHeader
        siteName={site.name}
        resumeUrl={site.resumeUrl || undefined}
        back={{ href: localePath(locale), label: t(locale, 'home') }}
        locale={locale}
        languageHrefs={hasArabic ? { en: '/demo', ar: '/ar/demo' } : undefined}
      />
      <main id="main" className="mx-auto max-w-page px-6 pb-24 pt-12 md:pt-16">
        <h1 className="font-display t-1 max-w-3xl">
          {t(locale, 'demoTitle')}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">{t(locale, 'demoLead')}</p>

        <div data-print-hide className="mt-10">
          <SlamViewport labels={simLabels(locale)} />
        </div>

        <h2 className="font-display t-3 mt-16">{t(locale, 'demoHow')}</h2>
        <ol className="mt-6 grid gap-x-10 gap-y-8 border-t border-border pt-8 md:grid-cols-2 lg:grid-cols-3">
          {steps.map(([title, body], i) => (
            <li key={title} >
              <p className="flex items-baseline gap-2 font-semibold tracking-tight">
                <span className="text-accent">{i + 1}</span>
                {t(locale, title)}
              </p>
              <p className="mt-2 leading-relaxed text-body">{t(locale, body)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">{t(locale, 'demoNote')}</p>
        <Link
          href={localePath(locale, '/#projects')}
          className="btn-primary mt-8 inline-flex rounded-lg px-6 py-3 text-sm font-semibold"
        >
          {t(locale, 'demoCta')}
        </Link>
      </main>
      <Footer locale={locale} />
    </div>
  )
}
