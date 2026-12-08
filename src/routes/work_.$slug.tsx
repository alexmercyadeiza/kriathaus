import { useRef } from 'react'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { ProjectCover } from '../components/PortfolioCard'
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from '../components/project-data'
import type { ProjectMediaBlock } from '../components/project-data'
import { useReveals } from '../lib/useReveals'

export const Route = createFileRoute('/work_/$slug')({
  component: ProjectDetailPage,
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug)
    if (!project) throw notFound()
    return { project, next: getNextProject(params.slug) }
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project
    if (!project) {
      return {
        meta: [
          { title: 'Project not found | Kriat Haus' },
          {
            name: 'description',
            content:
              'The project you were looking for is not in our portfolio.',
          },
        ],
      }
    }
    const title = `${project.title} | Kriat Haus`
    const description = project.shortDescription
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'article' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
      ],
    }
  },
  notFoundComponent: ProjectNotFound,
})

function ProjectDetailPage() {
  const { project, next } = Route.useLoaderData()
  const rootRef = useRef<HTMLDivElement>(null)
  useReveals(rootRef, project.slug)

  return (
    <div ref={rootRef} className="relative bg-black">
      <div
        className="kh-canvas relative"
      >
        <Header />

        {/* Title block */}
        <div className="kh-reveal mx-auto w-[1320px] pt-[200px] max-md:mx-[20px] max-md:w-auto max-md:pt-[112px]">
          <Link
            to="/work"
            className="inline-flex items-center gap-[8px] text-[13px] uppercase tracking-[0.22em] text-white/60 no-underline transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span> All work
          </Link>

          <h1 className="mt-[40px] max-w-[1200px] text-[96px] font-medium leading-[0.98] tracking-[-0.025em] text-white max-md:mt-[24px] max-md:text-[48px] max-md:leading-[1.02]">
            {project.title}
          </h1>

          <p className="mt-[36px] max-w-[820px] text-[24px] font-light leading-[1.45] text-white/70 max-md:mt-[20px] max-md:text-[18px] max-md:leading-[1.5]">
            {project.intro}
          </p>
        </div>

        {/* Meta strip */}
        <div className="kh-reveal kh-reveal-d1 mx-auto mt-[100px] w-[1320px] border-t border-white/15 pt-[36px] max-md:mx-[20px] max-md:w-auto max-md:mt-[48px] max-md:pt-[28px]">
          <div className="grid grid-cols-4 gap-[40px] max-md:grid-cols-2 max-md:gap-x-[20px] max-md:gap-y-[24px]">
            <MetaItem label="Client" value={project.client} />
            {project.year ? (
              <MetaItem label="Year" value={project.year} />
            ) : (
              <MetaItem
                label="Focus"
                value={project.focus ?? 'Brand identity'}
              />
            )}
            <MetaItem label="Industry" value={project.industry} />
            <MetaItem
              label="Disciplines"
              value={project.disciplines.join(', ')}
            />
          </div>
        </div>

        {/* Cover */}
        <div
          className={`kh-reveal kh-reveal-d2 relative mx-auto mt-[80px] aspect-[3/2] w-[1320px] overflow-hidden max-md:mx-[20px] max-md:w-auto max-md:mt-[40px] ${project.cover.bg ?? 'bg-white/5'}`}
        >
          <ProjectCover project={project} />
        </div>

        {/* Body */}
        <div
          className={`flex flex-col pb-[80px] ${project.presentation === 'minimal' ? 'mt-[100px] gap-[120px] max-md:mt-[64px] max-md:gap-[72px]' : 'mt-[200px] gap-[200px] max-md:mt-[64px] max-md:gap-[72px]'}`}
        >
          {project.body.map((block, i) => (
            <MediaBlock key={i} block={block} />
          ))}
        </div>

        {/* Next project teaser */}
        {PROJECTS.length > 1 && (
          <section className="kh-reveal mx-auto mt-[200px] w-[1320px] border-t border-white/15 pt-[60px] max-md:mx-[20px] max-md:w-auto max-md:mt-[80px] max-md:pt-[40px]">
            <p className="text-[14px] uppercase tracking-[0.22em] text-white/50">
              Next project
            </p>
            <Link
              to="/work/$slug"
              params={{ slug: next.slug }}
              className="group mt-[28px] flex items-end justify-between gap-[40px] no-underline max-md:mt-[20px] max-md:flex-col-reverse max-md:items-stretch max-md:gap-[24px]"
            >
              <div className="flex-1">
                <h2 className="text-[72px] font-medium leading-[1] tracking-[-0.02em] text-white max-md:text-[40px]">
                  {next.title}
                </h2>
                <p className="mt-[24px] max-w-[620px] text-[18px] font-light leading-[1.5] text-white/60 max-md:mt-[14px] max-md:text-[16px]">
                  {next.shortDescription}
                </p>
              </div>
              <div
                className={`relative h-[260px] w-[420px] flex-none overflow-hidden rounded-[10px] max-md:aspect-[3/2] max-md:h-auto max-md:w-full ${next.cover.bg ?? 'bg-white/5'}`}
              >
                <ProjectCover project={next} />
              </div>
            </Link>
          </section>
        )}

        {/* Footer in flow */}
        <div className="relative mt-[180px] h-[383px] max-md:mt-[96px] max-md:h-auto">
          <Footer top={0} />
        </div>
      </div>
    </div>
  )
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[12px] uppercase tracking-[0.22em] text-white/50">
        {label}
      </div>
      <div className="mt-[10px] text-[15px] leading-[1.4] text-white">
        {value}
      </div>
    </div>
  )
}

function MediaBlock({ block }: { block: ProjectMediaBlock }) {
  switch (block.kind) {
    case 'gallery':
      return (
        <section className="kh-reveal mx-auto w-[1320px] max-md:mx-[20px] max-md:w-auto">
          <div
            className="grid grid-cols-[repeat(var(--kh-cols),minmax(0,1fr))] items-center gap-[24px] max-md:grid-cols-1 max-md:gap-[16px]"
            style={{ '--kh-cols': block.images.length } as React.CSSProperties}
          >
            {block.images.map((image) => (
              <div
                key={image.image}
                className="overflow-hidden"
                style={{ backgroundColor: image.color ?? 'transparent' }}
              >
                <img
                  src={image.image}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className={`block w-full ${image.padded ? 'aspect-[4/3] object-contain p-[80px] max-md:p-[28px]' : 'h-auto'}`}
                />
              </div>
            ))}
          </div>
          <div className="mt-[40px] grid grid-cols-12 gap-[40px] max-md:mt-[20px] max-md:grid-cols-1 max-md:gap-[12px]">
            <Label className="col-span-3 max-md:col-span-1">{block.label}</Label>
            <Rationale className="col-span-7 col-start-5 max-md:col-span-1 max-md:col-start-auto">
              {block.rationale}
            </Rationale>
          </div>
        </section>
      )
    case 'figure-full':
      return (
        <section className="kh-reveal mx-auto w-[1320px] max-md:mx-[20px] max-md:w-auto">
          <div
            className={`overflow-hidden rounded-[12px] ${block.bg ?? 'bg-white/5'}`}
          >
            {block.image ? (
              <img
                alt={block.alt}
                src={block.image}
                loading="lazy"
                decoding="async"
                className={`block w-full object-cover ${block.aspect ?? 'aspect-[16/9]'}`}
              />
            ) : (
              <div
                className={`block w-full ${block.aspect ?? 'aspect-[16/9]'}`}
                aria-label={block.alt}
              />
            )}
          </div>
          {(block.label || block.rationale) && (
            <div className="mt-[40px] grid grid-cols-12 gap-[40px] max-md:mt-[20px] max-md:grid-cols-1 max-md:gap-[12px]">
              {block.label && (
                <Label className="col-span-3 max-md:col-span-1">{block.label}</Label>
              )}
              {block.rationale && (
                <Rationale className="col-span-7 col-start-5 max-md:col-span-1 max-md:col-start-auto">
                  {block.rationale}
                </Rationale>
              )}
            </div>
          )}
        </section>
      )

    case 'figure-left':
      return (
        <section className="kh-reveal mx-auto grid w-[1320px] grid-cols-12 gap-[40px] max-md:mx-[20px] max-md:w-auto max-md:grid-cols-1 max-md:gap-[20px]">
          <div className="col-span-7 overflow-hidden rounded-[12px] bg-white/5 max-md:col-span-1">
            <img
              alt={block.alt}
              src={block.image}
              loading="lazy"
              decoding="async"
              className={`block w-full object-cover ${block.aspect ?? 'aspect-[4/5]'}`}
            />
          </div>
          <div className="col-span-4 col-start-9 self-end pb-[20px] max-md:col-span-1 max-md:col-start-auto max-md:pb-0">
            <Label>{block.label}</Label>
            <Rationale className="mt-[24px] max-md:mt-[12px]">{block.rationale}</Rationale>
          </div>
        </section>
      )

    case 'figure-right':
      return (
        <section className="kh-reveal mx-auto grid w-[1320px] grid-cols-12 gap-[40px] max-md:mx-[20px] max-md:w-auto max-md:grid-cols-1 max-md:gap-[20px]">
          <div className="col-span-4 self-start pt-[40px] max-md:col-span-1 max-md:pt-0">
            <Label>{block.label}</Label>
            <Rationale className="mt-[24px] max-md:mt-[12px]">{block.rationale}</Rationale>
          </div>
          <div className="col-span-7 col-start-6 overflow-hidden rounded-[12px] bg-white/5 max-md:col-span-1 max-md:col-start-auto">
            <img
              alt={block.alt}
              src={block.image}
              loading="lazy"
              decoding="async"
              className={`block w-full object-cover ${block.aspect ?? 'aspect-[4/5]'}`}
            />
          </div>
        </section>
      )

    case 'pair':
      return (
        <section className="kh-reveal mx-auto w-[1320px] max-md:mx-[20px] max-md:w-auto">
          <div className="grid grid-cols-12 gap-[24px] max-md:grid-cols-1 max-md:gap-[16px]">
            <div className="col-span-5 overflow-hidden rounded-[12px] bg-white/5 max-md:col-span-1">
              <img
                alt={block.primary.alt}
                src={block.primary.image}
                loading="lazy"
                decoding="async"
                className="block aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="col-span-7 self-end overflow-hidden rounded-[12px] bg-white/5 max-md:col-span-1">
              <img
                alt={block.secondary.alt}
                src={block.secondary.image}
                loading="lazy"
                decoding="async"
                className="block aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div className="mt-[40px] grid grid-cols-12 gap-[40px] max-md:mt-[20px] max-md:grid-cols-1 max-md:gap-[12px]">
            <Label className="col-span-3 max-md:col-span-1">{block.label}</Label>
            <Rationale className="col-span-7 col-start-5 max-md:col-span-1 max-md:col-start-auto">
              {block.rationale}
            </Rationale>
          </div>
        </section>
      )

    case 'gallery-3':
      return (
        <section className="kh-reveal mx-auto w-[1320px] max-md:mx-[20px] max-md:w-auto">
          <div className="grid grid-cols-3 gap-[24px] max-md:grid-cols-1 max-md:gap-[16px]">
            {block.images.map((img, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-[12px] bg-white/5"
              >
                <img
                  alt={img.alt}
                  src={img.image}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[3/4] w-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="mt-[40px] grid grid-cols-12 gap-[40px] max-md:mt-[20px] max-md:grid-cols-1 max-md:gap-[12px]">
            <Label className="col-span-3 max-md:col-span-1">{block.label}</Label>
            <Rationale className="col-span-7 col-start-5 max-md:col-span-1 max-md:col-start-auto">
              {block.rationale}
            </Rationale>
          </div>
        </section>
      )

    case 'quote':
      return (
        <section className="kh-reveal mx-auto w-[1100px] py-[40px] text-center max-md:mx-[20px] max-md:w-auto max-md:py-0">
          <p className="text-[56px] font-light leading-[1.1] tracking-[-0.015em] text-white max-md:text-[30px] max-md:leading-[1.2]">
            “{block.text}”
          </p>
          {block.attribution && (
            <p className="mt-[28px] text-[13px] uppercase tracking-[0.22em] text-white/50">
              {block.attribution}
            </p>
          )}
        </section>
      )

    case 'scope':
      return (
        <section className="kh-reveal mx-auto grid w-[1320px] grid-cols-12 gap-[40px] max-md:mx-[20px] max-md:w-auto max-md:grid-cols-1 max-md:gap-[20px]">
          <Label className="col-span-3 pt-[28px] max-md:col-span-1 max-md:pt-0">{block.label}</Label>
          <ol className="col-span-8 col-start-5 max-md:col-span-1 max-md:col-start-auto">
            {block.items.map((item, i) => (
              <li
                key={item.title}
                className="grid grid-cols-8 gap-[40px] border-t border-white/15 py-[28px] last:border-b max-md:grid-cols-1 max-md:gap-[10px] max-md:py-[22px]"
              >
                <div className="col-span-3 flex gap-[20px] max-md:col-span-1 max-md:gap-[14px]">
                  <span className="pt-[5px] text-[13px] tracking-[0.22em] text-white/40">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[22px] font-medium leading-[1.3] text-white max-md:text-[19px]">
                    {item.title}
                  </span>
                </div>
                <p className="col-span-5 text-[17px] font-light leading-[1.6] text-white/75 max-md:col-span-1 max-md:text-[16px]">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )
    case 'stats':
      return (
        <section className="kh-reveal mx-auto w-[1320px] max-md:mx-[20px] max-md:w-auto">
          <div className="grid grid-cols-3 gap-[80px] border-t border-white/15 pt-[60px] max-md:grid-cols-1 max-md:gap-[36px] max-md:pt-[40px]">
            {block.items.map((item, i) => (
              <div key={i}>
                <div className="text-[13px] uppercase tracking-[0.22em] text-white/40">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="mt-[20px] text-[72px] font-medium leading-[1] tracking-[-0.025em] text-white max-md:mt-[12px] max-md:text-[48px]">
                  {item.value}
                </div>
                <div className="mt-[16px] text-[15px] leading-[1.4] text-white/60">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </section>
      )
  }
}

function Label({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`text-[13px] uppercase tracking-[0.22em] text-white/60 max-md:text-[12px] ${className}`}
    >
      {children}
    </div>
  )
}

function Rationale({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p
      className={`text-[20px] font-light leading-[1.55] text-white/85 max-md:text-[17px] ${className}`}
    >
      {children}
    </p>
  )
}

function ProjectNotFound() {
  return (
    <div className="relative min-h-screen bg-black">
      <div
        className="kh-canvas relative"
      >
        <Header />
        <div className="mx-auto w-[1320px] pt-[300px] text-center max-md:mx-[20px] max-md:w-auto max-md:pt-[160px]">
          <p className="text-[14px] uppercase tracking-[0.22em] text-white/60">
            404
          </p>
          <h1 className="mt-[20px] text-[64px] font-medium leading-[1.1] text-white max-md:text-[36px]">
            We couldn&rsquo;t find that project.
          </h1>
          <Link
            to="/work"
            className="mt-[40px] inline-flex h-[52px] items-center gap-[10px] rounded-full bg-white px-[26px] text-[15px] font-medium text-black no-underline"
          >
            Back to work
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
