import { getSite, getSocials } from '@/lib/content'
import { outbound } from '@/lib/links'
import type { Locale } from '@/lib/locale'

export default async function Footer({ locale = 'en' }: { locale?: Locale }) {
  const [site, socials] = await Promise.all([getSite(locale), getSocials(locale)])

  return (
    <footer data-print-hide className="site-footer border-t border-border text-sm">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-8">
        <p className="text-muted">
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={`mailto:${site.email}`} dir="ltr" className="ed-link">
              {site.email}
            </a>
          </li>
          {socials.slice(0, 5).map((s) => (
            <li key={s.href}>
              <a {...outbound(s.href)} className="ed-link">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
