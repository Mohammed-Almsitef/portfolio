import Link from 'next/link'
import { localePath, t, type Locale } from '@/lib/locale'
import LanguageSwitch from './LanguageSwitch'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

/**
 * The bar on every page but the home page: same height, grid and controls as
 * the home navigation, with a way back in place of the section links.
 */
export default function SiteHeader({
  siteName,
  resumeUrl,
  back,
  locale = 'en',
  languageHrefs,
}: {
  siteName: string
  resumeUrl?: string
  back: { href: string; label: string }
  locale?: Locale
  languageHrefs?: Record<Locale, string>
}) {
  return (
    <header data-print-hide className="sticky top-0 z-40 border-b border-border bg-bg">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-6">
        <Link
          href={localePath(locale)}
          aria-label={siteName}
          className="tap items-center gap-2.5 text-[0.9375rem] font-semibold tracking-tight transition-colors hover:text-accent"
        >
          <Logo id="page-logo" weight="medium" className="h-9 w-auto shrink-0" />
          <span className="hidden truncate sm:inline">{siteName}</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href={back.href}
            className="tap me-2 gap-1.5 whitespace-nowrap text-sm text-body transition-colors hover:text-accent"
          >
            <span aria-hidden="true" className="inline-block rtl:-scale-x-100">
              ←
            </span>
            {back.label}
          </Link>
          {resumeUrl && (
            <a
              href={resumeUrl}
              className="btn-ghost hidden h-9 items-center rounded-lg px-3 text-sm font-medium sm:inline-flex"
            >
              {t(locale, 'cv')}
            </a>
          )}
          {languageHrefs && <LanguageSwitch locale={locale} hrefs={languageHrefs} />}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
