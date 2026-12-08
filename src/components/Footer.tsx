type Props = { top?: number }

export function Footer({ top = 4993 }: Props = {}) {
  return (
    <div
      className="absolute left-1/2 h-[323px] w-[1320px] -translate-x-1/2 max-md:static max-md:flex max-md:h-auto max-md:w-full max-md:translate-x-0 max-md:flex-col max-md:gap-[28px] max-md:px-[20px] max-md:pb-[40px]"
      style={{ top: `${top}px` }}
    >
      <div className="absolute left-0 right-0 top-0 flex h-[29px] items-center justify-between whitespace-nowrap text-[24px] text-white max-md:static max-md:h-auto max-md:flex-col max-md:items-start max-md:gap-[14px] max-md:text-[20px]">
        <a
          href="mailto:hello@kriathaus.com"
          className="kh-nav-link"
        >
          hello@kriathaus.com
        </a>
        <nav className="flex items-center gap-[48px] max-md:gap-[24px] max-md:text-[17px] max-md:text-white/70">
          <a href="#" className="kh-nav-link">
            Instagram
          </a>
          <a href="#" className="kh-nav-link">
            Linkedin
          </a>
        </nav>
      </div>

      <div className="absolute left-0 top-[59px] h-[175px] w-full max-md:static max-md:h-auto">
        <img
          alt="Kriat Haus"
          src="/figma/kriathaus-wordmark.svg"
          className="block size-full max-md:h-auto"
          decoding="async"
        />
      </div>

      <div className="absolute left-0 top-[264px] flex h-[29px] items-center gap-[10px] whitespace-nowrap text-[24px] text-white max-md:static max-md:h-auto max-md:gap-[6px] max-md:text-[14px] max-md:text-white/70">
        <span>2026 Kriat Haus</span>
        <img
          alt=""
          src="/figma/copyright.svg"
          className="size-[25px] max-md:size-[14px] max-md:opacity-70"
          decoding="async"
        />
        <span>All Rights Reserved.</span>
      </div>

      <div className="absolute right-0 top-[264px] flex h-[29px] items-center whitespace-nowrap text-[14px] tracking-[0.04em] text-white/50 max-md:static max-md:-mt-[20px] max-md:h-auto max-md:text-[12px]">
        RC 7789178 / TIN 2501110251782
      </div>
    </div>
  )
}
