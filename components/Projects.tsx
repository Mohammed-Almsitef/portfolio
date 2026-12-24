import Image from 'next/image'
import Link from 'next/link'
import { getProjects, type Project } from '@/lib/content'
import { outbound } from '@/lib/links'
import { localePath, t, type Locale } from '@/lib/locale'
import ProjectClip from './ProjectClip'
import Section, { Row } from './Section'

/** Real pictures and clips only: a project without one is told in words. */
function Media({ p, wide }: { p: Project; wide: boolean }) {
  const box = `aspect-[16/9] w-full ${wide ? '' : 'max-w-md'}`
  if (p.clip) return <ProjectClip src={p.clip} poster={p.image} title={p.title} className={box} />
  return (
    <div className={`relative overflow-hidden ${box}`}>
      <Image
        src={p.image!}
        alt={p.title}
        fill
        sizes={wide ? '(max-width: 1280px) 100vw, 1232px' : '(max-width: 768px) 100vw, 448px'}
        className="object-cover"
      />
    </div>
  )
}

export default async function Projects({ title, locale = 'en' }: { title: string; locale?: Locale }) {
  const projects = await getProjects(locale)

  return (
    <Section id="projects" title={title}>
      <ol className="space-y-14 md:space-y-16">
        {projects.map((p, i) => {
          const media = Boolean(p.clip || p.image)
          const lead = i === 0 && media
          return (
            <li key={p.slug}>
              <article>
                {lead && (
                  <div className="mb-7">
                    <Media p={p} wide />
                  </div>
                )}
                <Row
                  side={
                    <>
                      <h3 className="font-display t-4">
                        <Link href={localePath(locale, `/projects/${p.slug}`)} className="ed-link">
                          {p.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-muted">{p.year}</p>
                    </>
                  }
                >
                  <p className="max-w-2xl leading-relaxed text-body">{p.summary}</p>
                  <p className="mt-3 max-w-2xl text-sm text-muted">{p.tags.slice(0, 5).join(', ')}</p>
                  {(p.repoUrl || p.videoUrl) && (
                    <p className="mt-3 flex gap-5 text-sm">
                      {p.repoUrl && <a {...outbound(p.repoUrl)} className="ed-link">{t(locale, 'source')}</a>}
                      {p.videoUrl && <a {...outbound(p.videoUrl)} className="ed-link">{t(locale, 'video')}</a>}
                    </p>
                  )}
                  {media && !lead && (
                    <div className="mt-6">
                      <Media p={p} wide={false} />
                    </div>
                  )}
                </Row>
              </article>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
