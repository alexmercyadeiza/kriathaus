import { useRef } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { useReveals } from '../lib/useReveals'

const TEAM_TITLE = 'Team | Kriat Haus'
const TEAM_DESCRIPTION =
  'The partners and team behind Kriat Haus, a creative design and software agency.'

export const Route = createFileRoute('/team')({
  component: TeamPage,
  head: () => ({
    meta: [
      { title: TEAM_TITLE },
      { name: 'description', content: TEAM_DESCRIPTION },
      { property: 'og:title', content: TEAM_TITLE },
      { property: 'og:description', content: TEAM_DESCRIPTION },
      { name: 'twitter:title', content: TEAM_TITLE },
      { name: 'twitter:description', content: TEAM_DESCRIPTION },
    ],
  }),
})

// Placeholder: header, title and footer only. Team content comes later.
function TeamPage() {
  const rootRef = useRef<HTMLDivElement>(null)
  useReveals(rootRef)

  return (
    <div ref={rootRef} className="relative bg-black">
      <div
        className="kh-canvas relative h-[1100px] max-md:h-auto"
      >
        <Header />

        <main className="absolute left-1/2 top-[220px] w-[1320px] -translate-x-1/2 max-md:static max-md:mx-[20px] max-md:w-auto max-md:translate-x-0 max-md:pt-[120px]">
          <div className="kh-reveal mb-[28px] text-[13px] uppercase max-md:mb-[16px] max-md:text-[12px] tracking-[0.22em] text-white/60">
            The team
          </div>
          <h1 className="kh-reveal text-[120px] max-md:text-[64px] font-medium leading-[0.95] tracking-[-0.02em] text-white">
            Team
          </h1>
        </main>

        <div className="max-md:mt-[120px]">
          <Footer top={777} />
        </div>
      </div>
    </div>
  )
}
