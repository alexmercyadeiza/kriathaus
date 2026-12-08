import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'

type Props = {
  title: string
  description: string
  tags?: ReadonlyArray<string>
  bgClass?: string
  revealDelay?: 0 | 1 | 2 | 3 | 4
  slug?: string
  children?: ReactNode
}

export function ProjectCard({
  title,
  description,
  tags = [],
  bgClass = 'bg-white',
  revealDelay = 0,
  slug,
  children,
}: Props) {
  const delayClass = revealDelay > 0 ? `kh-reveal-d${revealDelay}` : ''

  const body = (
    <>
      <div
        className={`relative aspect-[3/2] w-full overflow-hidden ${bgClass}`}
      >
        {children}
      </div>

      <div className="mt-4">
        <div className="text-[18px] font-medium text-white">{title}</div>
        <div className="mt-2 max-w-105 text-[13px] leading-tight font-normal text-[#888]">
          {description}
        </div>
        {tags.length > 0 && (
          <ul className="mt-[14px] flex flex-wrap gap-[8px]" aria-label="Project type">
            {tags.map((tag, i) => (
              <li
                key={tag}
                className="kh-project-tag rounded-[4px] bg-white/10 px-[10px] py-[5px] text-[13px] text-white/75"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )

  if (slug) {
    return (
      <Link
        to="/work/$slug"
        params={{ slug }}
        className={`kh-reveal ${delayClass} kh-project flex w-full flex-col no-underline`}
      >
        {body}
      </Link>
    )
  }

  return (
    <div className={`kh-reveal ${delayClass} kh-project flex w-full flex-col`}>
      {body}
    </div>
  )
}
