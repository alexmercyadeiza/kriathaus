import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'

// Illustrations and photographs share the same square portrait framing.
type Partner = { name: string; image: string; illustration: string }

const PARTNERS: Array<Partner> = [
  {
    name: 'Partner one',
    image: '/images/partners/partner-one-color.jpg',
    illustration: '/images/partners/partner-one-blue.png',
  },
  {
    name: 'Partner two',
    image: '/images/partners/partner-two-color.jpg',
    illustration: '/images/partners/partner-two-blue.png',
  },
]

function PartnerPortrait({
  partner,
  overlap,
}: {
  partner: Partner
  overlap: boolean
}) {
  const [showPhoto, setShowPhoto] = useState(false)

  return (
    <button
      type="button"
      aria-label={`Show real photo of ${partner.name.toLowerCase()}`}
      aria-pressed={showPhoto}
      onClick={() => setShowPhoto((shown) => !shown)}
      className={`group relative inline-block size-[34px] max-md:size-[28px] shrink-0 cursor-pointer overflow-hidden rounded-full border-0 bg-neutral-400 p-0 ring-[3px] ring-black hover:z-10 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${overlap ? '-ml-[6px]' : ''}`}
    >
      <img
        alt=""
        src={partner.illustration}
        width={34}
        height={34}
        className="block size-full object-cover object-center"
        decoding="async"
      />
      <img
        alt=""
        src={partner.image}
        width={34}
        height={34}
        className={`absolute inset-0 size-full object-cover object-center transition-opacity duration-300 ease-out group-hover:opacity-100 motion-reduce:transition-none ${showPhoto ? 'opacity-100' : 'opacity-0'}`}
        decoding="async"
      />
    </button>
  )
}

function Partners() {
  return (
    <span
      className="mx-[6px] inline-flex -translate-y-[3px] align-middle"
      role="group"
      aria-label="our two partners"
    >
      {PARTNERS.map((p, i) => (
        <PartnerPortrait key={p.name} partner={p} overlap={i > 0} />
      ))}
    </span>
  )
}

// Total length of the slow intro animation (see .kh-stat-intro in styles.css).
const INTRO_MS = 2400

// Plays the icons' intro once: after the home splash has cleared and the
// paragraph has had a moment to fade in. Hover animations take over after.
function useStatIntro() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let start: number | undefined
    let stop: number | undefined
    const poll = window.setInterval(() => {
      if (document.querySelector('.kh-splash')) return
      window.clearInterval(poll)
      start = window.setTimeout(() => {
        setPlaying(true)
        stop = window.setTimeout(() => setPlaying(false), INTRO_MS)
      }, 700)
    }, 150)
    return () => {
      window.clearInterval(poll)
      window.clearTimeout(start)
      window.clearTimeout(stop)
    }
  }, [])

  return playing
}

function Stat({
  icon,
  value,
  intro,
}: {
  icon: 'brand' | 'platform'
  value: number | string
  intro: boolean
}) {
  return (
    <span className={`kh-stat ${intro ? 'kh-stat-intro' : ''} mx-[4px] inline-flex -translate-y-[2px] items-center gap-[8px] rounded-full bg-white/[0.07] py-[3px] pr-[14px] pl-[10px] align-middle text-[24px] leading-none text-white/90 max-md:gap-[6px] max-md:pr-[11px] max-md:pl-[8px] max-md:text-[18px]`}>
      <span className="text-white/40" aria-hidden="true">
        {icon === 'brand' ? <BrandIcon /> : <PlatformIcon />}
      </span>
      {value}
    </span>
  )
}

function BrandIcon() {
  // Four-point spark: identity, a mark.
  return (
    <svg className="kh-spark" width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.5c.6 4.9 4.6 8.9 9.5 9.5-4.9.6-8.9 4.6-9.5 9.5-.6-4.9-4.6-8.9-9.5-9.5 4.9-.6 8.9-4.6 9.5-9.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

function PlatformIcon() {
  // Stacked layers: product, software.
  return (
    <svg
      className="kh-stack"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
    >
      {/* Order matters: layers land bottom first, top last. */}
      <path className="kh-stack-layer" d="M2.5 16.5l9.5 5 9.5-5" />
      <path className="kh-stack-layer" d="m2.5 12.5 9.5 5 9.5-5" />
      <path
        className="kh-stack-layer"
        d="M12 3 2.5 8 12 13l9.5-5L12 3Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function StudioIntro() {
  const intro = useStatIntro()

  return (
    <p className="w-full text-justify text-[28px] leading-[1.35] text-white [text-align-last:left] max-md:text-left max-md:text-[22px] max-md:leading-[1.5]">
      We are Kriat Haus, a creative design and software agency. Two partners
      <Partners />
      and a hands-on{' '}
      <Link
        to="/team"
        className="text-white"
      >
        team
      </Link>
      , we have shaped
      <Stat icon="brand" value="80+" intro={intro} />
      brands and shipped
      <Stat icon="platform" value={53} intro={intro} />
      platforms by questioning the brief before we answer it, turning ambitious
      ideas into work that is impossible to ignore.
    </p>
  )
}
