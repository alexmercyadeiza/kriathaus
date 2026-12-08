const SORTS = ['Curated', 'A–Z', 'Z–A'] as const
export type WorkSort = (typeof SORTS)[number]

export function WorkFilterBar({
  sort,
  onSortChange,
}: {
  sort: WorkSort
  onSortChange: (sort: WorkSort) => void
}) {
  return (
    <div className="flex h-[29px] items-center justify-between whitespace-nowrap text-[24px] text-white max-md:h-auto max-md:flex-col max-md:items-start max-md:gap-[14px] max-md:text-[17px]">
      <span className="text-white/60">Brand, web & mobile</span>
      <div className="flex items-center gap-[48px] max-md:gap-[24px]">
        {SORTS.map((s) => {
          const active = s === sort
          return (
            <button
              key={s}
              type="button"
              onClick={() => onSortChange(s)}
              className={
                'kh-nav-link transition-colors duration-300 ' +
                (active ? 'text-white' : 'text-[#888] hover:text-white')
              }
              aria-pressed={active}
            >
              {s}
            </button>
          )
        })}
      </div>
    </div>
  )
}
