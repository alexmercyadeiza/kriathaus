import { useRef } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { PortfolioCard } from '../components/PortfolioCard'
import { PROJECTS } from '../components/project-data'
import { ResourceItem } from '../components/ResourceItem'
import { RESOURCES } from '../components/resource-data'
import { SplashIntro } from '../components/SplashIntro'
import { StudioIntro } from '../components/StudioIntro'
import { useReveals } from '../lib/useReveals'

const HOME_TITLE = 'Kriat Haus | A studio for brand, web, and product design'
const HOME_DESCRIPTION =
  'A creative studio shaping brands, websites, and digital products that make ambitious ideas impossible to ignore.'

export const Route = createFileRoute('/')({
  component: HomePage,
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: 'description', content: HOME_DESCRIPTION },
      { property: 'og:title', content: HOME_TITLE },
      { property: 'og:description', content: HOME_DESCRIPTION },
      { name: 'twitter:title', content: HOME_TITLE },
      { name: 'twitter:description', content: HOME_DESCRIPTION },
    ],
  }),
})

function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null)
  useReveals(rootRef)

  return (
    <div ref={rootRef} className="relative bg-black">
      <SplashIntro />
      <div
        className="kh-canvas relative"
      >
        <Header />

        {/* About text */}
        <div className="kh-reveal w-full px-[60px] pt-[200px] max-md:px-[20px] max-md:pt-[112px]">
          <StudioIntro />
        </div>

        {/* Projects section */}
        <section id="projects" className="mx-auto mt-[100px] w-[1320px] max-md:mx-[20px] max-md:mt-[64px] max-md:w-auto">
          <div className="kh-reveal mb-[40px] flex items-center justify-between max-md:mb-[24px]">
            <span className="text-[16px] font-medium text-white">Projects</span>
            <a
              href="/work"
              className="inline-flex h-[44px] items-center gap-[10px] rounded-full bg-white/10 px-[22px] text-[16px] max-md:h-[40px] max-md:px-[18px] max-md:text-[15px] font-medium text-white no-underline transition-colors hover:bg-white/15"
            >
              Show more
              <span className="text-[18px] leading-none">+</span>
            </a>
          </div>
          <div className="grid grid-cols-3 gap-x-[24px] max-md:grid-cols-2 max-md:gap-x-[16px] max-md:gap-y-[40px] max-sm:grid-cols-1 gap-y-[48px]">
            {PROJECTS.slice(0, 6).map((project, index) => (
              <PortfolioCard
                key={project.slug}
                project={
                  project.slug === 'subpal'
                    ? {
                        ...project,
                        cover: {
                          image: '/projects/subpal/cover.webp',
                          alt: 'SubPal app on white with the message Share the fun',
                        },
                      }
                    : project
                }
                index={index}
              />
            ))}
          </div>
        </section>

        {/* Resources section */}
        <section id="resources" className="mx-auto mt-[160px] w-[1320px] max-md:mx-[20px] max-md:mt-[96px] max-md:w-auto">
          <div className="kh-reveal mb-[40px] flex items-center justify-between max-md:mb-[24px]">
            <span className="text-[16px] font-medium text-white">
              Resources
            </span>
            <a
              href="#"
              className="inline-flex h-[44px] items-center gap-[10px] rounded-full bg-white/10 px-[22px] text-[16px] max-md:h-[40px] max-md:px-[18px] max-md:text-[15px] font-medium text-white no-underline transition-colors hover:bg-white/15"
            >
              Show more
              <span className="text-[18px] leading-none">+</span>
            </a>
          </div>
          {RESOURCES.map((r) => (
            <div key={r.title} className="kh-reveal border-t border-white/15">
              <div className="ml-[360px] py-[40px] max-md:ml-0 max-md:py-[24px]">
                <ResourceItem {...r} />
              </div>
            </div>
          ))}
        </section>

        <div className="relative mt-[160px] h-[383px] max-md:mt-[96px] max-md:h-auto">
          <Footer top={0} />
        </div>
      </div>
    </div>
  )
}
