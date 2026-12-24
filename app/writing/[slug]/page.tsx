import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'
import PostBody from '@/components/PostBody'
import ScrollProgress from '@/components/ScrollProgress'
import { DraftBadge, formatDate } from '@/components/Writing'
import { getPost, getPosts, getSite } from '@/lib/content'
import { t } from '@/lib/locale'

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/writing/${slug}` },
    openGraph: { title: post.title, description: post.summary, type: 'article', publishedTime: post.date },
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [post, site] = await Promise.all([getPost(slug), getSite()])
  if (!post) notFound()

  return (
    <div>
      <ScrollProgress />
      <SiteHeader
        siteName={site.name}
        resumeUrl={site.resumeUrl || undefined}
        back={{ href: '/writing', label: t('en', 'allWritingBack') }}
      />
      <main id="main" className="mx-auto max-w-page px-6 pb-24 pt-14 md:pt-20">
        <article className="max-w-3xl">
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.tags.length > 0 && <span aria-hidden="true">·</span>}
            {post.tags.join(' · ')}
            {post.draft && <DraftBadge />}
          </p>
          <h1 className="font-display t-1 mt-4 ">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-body">{post.summary}</p>
          <div className="mt-10 border-t border-border pt-10">
            <PostBody node={post.node} />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
