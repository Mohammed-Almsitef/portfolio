import Link from 'next/link'
import { getPosts } from '@/lib/content'
import { t, type Locale } from '@/lib/locale'
import Section, { Row } from './Section'

/** The latest notes on the home page, linking to the full Writing index. */
export default async function Writing({ title, locale = 'en' }: { title: string; locale?: Locale }) {
  const posts = (await getPosts()).slice(0, 3)
  if (posts.length === 0) return null

  return (
    <Section id="writing" title={title}>
      <ul className="space-y-8">
        {posts.map((p) => (
          <li key={p.slug}>
            <Row
              side={
                <h3 className="font-display t-4">
                  <Link href={`/writing/${p.slug}`} className="ed-link">
                    {p.title}
                  </Link>
                </h3>
              }
            >
              <p className="max-w-2xl leading-relaxed text-body">{p.summary}</p>
              <p className="mt-1.5 flex items-center gap-3 text-sm text-muted">
                <time dateTime={p.date}>{formatDate(p.date)}</time>
                {p.draft && <DraftBadge />}
              </p>
            </Row>
          </li>
        ))}
      </ul>
      <p className="mt-10">
        <Link href="/writing" className="ed-link">
          {t(locale, 'allPosts')}
        </Link>
      </p>
    </Section>
  )
}

export function formatDate(iso: string) {
  if (!iso) return ''
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function DraftBadge() {
  return (
    <span className="rounded-full border border-[rgb(var(--tone-amber)/0.5)] px-2 py-0.5 text-xs font-medium uppercase tracking-wider text-[rgb(var(--tone-amber))]">
      Draft
    </span>
  )
}
