import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'
import { DraftBadge, formatDate } from '@/components/Writing'
import { getPosts, getSite } from '@/lib/content'
import { t } from '@/lib/locale'

export const metadata: Metadata = {
  title: t('en', 'writingKicker'),
  description: t('en', 'writingIntro'),
  alternates: { canonical: '/writing' },
}

export default async function WritingIndex() {
  const [posts, site] = await Promise.all([getPosts(), getSite()])
  return (
    <div>
      <SiteHeader
        siteName={site.name}
        resumeUrl={site.resumeUrl || undefined}
        back={{ href: '/', label: t('en', 'home') }}
      />
      <main id="main" className="mx-auto max-w-page px-6 pb-24 pt-14 md:pt-20">
        <div className="max-w-3xl">
        <h1 className="font-display t-1 mt-3">
          {t('en', 'writingTitle')}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-body">
          {t('en', 'writingIntro')}
        </p>
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/writing/${p.slug}`} className="group block py-7">
                <p className="flex items-center gap-2 text-sm text-muted">
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                  {p.draft && <DraftBadge />}
                </p>
                <h2 className="font-display t-4 mt-2 decoration-1 underline-offset-[0.18em] group-hover:underline">
                  {p.title}
                </h2>
                <p className="mt-2 leading-relaxed text-body">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </main>
      <Footer />
    </div>
  )
}
