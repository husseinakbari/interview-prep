import { Presentation } from 'lucide-react'

const card =
  'col-start-1 row-start-1 aspect-[1.57] w-[min(56%,230px)] rounded-[15px] border min-[641px]:w-[min(68%,338px)]'

const spark = 'absolute font-sans text-[32px]/none font-light text-[#6a9377]'
const copyBar = 'block h-[5px] rounded-full min-[641px]:h-[7px]'
const chartBar = 'w-[14%] rounded-[4px_4px_1px_1px]'

export default function DeckIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative grid h-[184px] w-full place-items-center bg-[radial-gradient(circle,#9fb6a0_1px,transparent_1.25px)] bg-size-[20px_20px] text-[#315e46] mask-[linear-gradient(transparent,#000_20%)] min-[641px]:absolute min-[641px]:inset-[0_0_0_52%] min-[641px]:h-auto min-[641px]:w-auto min-[641px]:mask-[linear-gradient(90deg,transparent,#000_12%,#000)]"
    >
      <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#d6e5d6_0%,transparent_64%)]" />
      <span className="absolute top-1/2 w-[88%] border-t border-dashed border-[#7e9d85] opacity-[.46]" />
      <span className="absolute left-[53%] h-[90%] border-l border-dashed border-[#7e9d85] opacity-[.46]" />
      <span className={`${spark} bottom-[17%] left-[14%]`}>+</span>
      <span className={`${spark} top-[16%] right-[12%]`}>+</span>
      <div
        className={`${card} -translate-x-[13%] translate-y-[7%] -rotate-12 border-[#9db9a2] bg-[#b6d2b9]`}
      />
      <div
        className={`${card} translate-x-[11%] translate-y-[9%] rotate-[9deg] border-[#9db9a2] bg-[#d4e5cf]`}
      />
      <div
        className={`${card} grid -translate-y-[3%] -rotate-[4deg] grid-rows-[20px_1fr_13px] overflow-hidden border-[#9ab49f] bg-[#fbfcf6] shadow-[0_14px_28px_#24452b26] min-[641px]:grid-rows-[27px_1fr_26px]`}
      >
        <div className="flex items-center gap-[5px] border-b border-[#deeadb] bg-[#f0f5eb] px-3">
          {[0, 1, 2].map((dot) => (
            <i key={dot} className="size-1.5 rounded-full bg-[#9eb8a1]" />
          ))}
          <span className="ml-auto h-[5px] w-[33px] rounded-full bg-[#d6e4d4]" />
        </div>
        <div className="grid grid-cols-[1.1fr_1fr] items-center gap-[12%] px-[10%] py-[7%] min-[641px]:py-[8%]">
          <div className="grid gap-[5px] min-[641px]:gap-2">
            <Presentation size={21} className="mb-[3px]" />
            <span className={`${copyBar} w-[92%] bg-[#447858]`} />
            <span className={`${copyBar} w-[72%] bg-[#9cbea2]`} />
            <span className={`${copyBar} w-[55%] bg-[#d3e2d1]`} />
          </div>
          <div className="flex h-full items-end justify-center gap-[6%] rounded-[7px] bg-[#e8f0e4] px-[12%] py-[9%]">
            <i className={`${chartBar} h-[36%] bg-[#a4c4a9]`} />
            <i className={`${chartBar} h-[55%] bg-[#82ac8b]`} />
            <i className={`${chartBar} h-[48%] bg-[#91b799]`} />
            <i className={`${chartBar} h-[81%] bg-[#4d8763]`} />
          </div>
        </div>
        <div className="flex items-start justify-center gap-[5px]">
          <i className="h-[5px] w-[15px] rounded-full bg-[#62916e]" />
          {[0, 1, 2].map((dot) => (
            <i key={dot} className="size-[5px] rounded-full bg-[#c9dbc9]" />
          ))}
        </div>
      </div>
    </div>
  )
}
