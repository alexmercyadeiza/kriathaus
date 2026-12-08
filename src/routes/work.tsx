import { useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { PortfolioCard } from '../components/PortfolioCard'
import { PROJECTS } from '../components/project-data'
import { WorkFilterBar } from '../components/WorkFilterBar'
import type { WorkSort } from '../components/WorkFilterBar'
import { useReveals } from '../lib/useReveals'

const WORK_TITLE = 'Work | Kriat Haus'
const WORK_DESCRIPTION =
  'Brand identities, websites and mobile apps. Explore design, development and launch work for SubPal, Mulla Africa, Cibo and more.'

export const Route = createFileRoute('/work')({
  component: WorkPage,
  head: () => ({
    meta: [
      { title: WORK_TITLE },
      { name: 'description', content: WORK_DESCRIPTION },
      { property: 'og:title', content: WORK_TITLE },
      { property: 'og:description', content: WORK_DESCRIPTION },
      { name: 'twitter:title', content: WORK_TITLE },
      { name: 'twitter:description', content: WORK_DESCRIPTION },
    ],
  }),
})

function WorkPage() {
  const rootRef = useRef<HTMLDivElement>(null)
  useReveals(rootRef)
  const [sort, setSort] = useState<WorkSort>('Curated')
  const projects =
    sort === 'Curated'
      ? PROJECTS
      : [...PROJECTS].sort((a, b) =>
          sort === 'A–Z'
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title),
        )

  return (
    <div ref={rootRef} className="relative bg-black">
      <div
        className="kh-canvas relative"
      >
        <Header />

        {/* Filter + sort bar — anchored inside the 1320 content column */}
        <div className="kh-reveal mx-auto w-[1320px] pt-[280px] max-md:mx-[20px] max-md:w-auto max-md:pt-[120px]">
          <h1 className="mb-[64px] text-[72px] font-medium leading-none tracking-[-0.03em] max-md:mb-[28px] max-md:text-[44px]">
            Selected work
            <span className="ml-[16px] align-top text-[20px] text-white/40 max-md:ml-[8px] max-md:text-[15px]">
              ({PROJECTS.length})
            </span>
          </h1>
          <WorkFilterBar sort={sort} onSortChange={setSort} />
        </div>

        {/* Project grid: three columns, 3:2 cards */}
        <div className="mx-auto mt-[60px] grid w-[1320px] grid-cols-3 gap-x-[24px] gap-y-[64px] max-md:mx-[20px] max-md:mt-[32px] max-md:w-auto max-md:grid-cols-2 max-md:gap-x-[16px] max-md:gap-y-[40px] max-sm:grid-cols-1">
          {projects.map((project, index) => (
            <PortfolioCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="relative mt-[180px] h-[383px] max-md:mt-[96px] max-md:h-auto">
          <Footer top={0} />
        </div>
      </div>
    </div>
  )
}
