import { Presentation } from 'lucide-react'

const card =
  'col-start-1 row-start-1 aspect-[1.57] w-[min(56%,230px)] rounded-[15px] border min-[641px]:w-[min(68%,338px)]'

const spark = 'absolute font-sans text-[32px]/none font-light text-[#82bd9d]'
const copyBar = 'block h-[5px] rounded-full min-[641px]:h-[7px]'
const chartBar = 'w-[14%] rounded-[4px_4px_1px_1px]'

export default function DeckIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative grid h-[184px] w-full place-items-center bg-[radial-gradient(circle,#4d715f_1px,transparent_1.25px)] bg-size-[20px_20px] text-[#9de2b9] mask-[linear-gradient(transparent,#000_20%)] min-[641px]:absolute min-[641px]:inset-[0_0_0_52%] min-[641px]:h-auto min-[641px]:w-auto min-[641px]:mask-[linear-gradient(90deg,transparent,#000_12%,#000)]"
    >
      <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#345942_0%,transparent_64%)]" />
      <span className="absolute top-1/2 w-[88%] border-t border-dashed border-[#82ad96] opacity-[.46]" />
      <span className="absolute left-[53%] h-[90%] border-l border-dashed border-[#82ad96] opacity-[.46]" />
      <span className={`${spark} bottom-[17%] left-[14%]`}>+</span>
      <span className={`${spark} top-[16%] right-[12%]`}>+</span>
      <div
        className={`${card} -translate-x-[13%] translate-y-[7%] -rotate-12 border-[#517964] bg-[#294b3b]`}
      />
      <div
        className={`${card} translate-x-[11%] translate-y-[9%] rotate-[9deg] border-[#517964] bg-[#365b48]`}
      />
      <div
        className={`${card} grid -translate-y-[3%] -rotate-[4deg] grid-rows-[20px_1fr_13px] overflow-hidden border-[#658d76] bg-[#1d3329] shadow-[0_14px_28px_#08120c66] min-[641px]:grid-rows-[27px_1fr_26px]`}
      >
        <div className="flex items-center gap-[5px] border-b border-[#3f6050] bg-[#29463a] px-3">
          {[0, 1, 2].map((dot) => (
            <i key={dot} className="size-1.5 rounded-full bg-[#7fa68f]" />
          ))}
          <span className="ml-auto h-[5px] w-[33px] rounded-full bg-[#4a6c58]" />
        </div>
        <div className="grid grid-cols-[1.1fr_1fr] items-center gap-[12%] px-[10%] py-[7%] min-[641px]:py-[8%]">
          <div className="grid gap-[5px] min-[641px]:gap-2">
            <Presentation size={21} className="mb-[3px]" />
            <span className={`${copyBar} w-[92%] bg-[#a1dab7]`} />
            <span className={`${copyBar} w-[72%] bg-[#709e83]`} />
            <span className={`${copyBar} w-[55%] bg-[#527a64]`} />
          </div>
          <div className="flex h-full items-end justify-center gap-[6%] rounded-[7px] bg-[#274235] px-[12%] py-[9%]">
            <i className={`${chartBar} h-[36%] bg-[#689e80]`} />
            <i className={`${chartBar} h-[55%] bg-[#7cb493]`} />
            <i className={`${chartBar} h-[48%] bg-[#70a88a]`} />
            <i className={`${chartBar} h-[81%] bg-[#a2deba]`} />
          </div>
        </div>
        <div className="flex items-start justify-center gap-[5px]">
          <i className="h-[5px] w-[15px] rounded-full bg-[#87c19e]" />
          {[0, 1, 2].map((dot) => (
            <i key={dot} className="size-[5px] rounded-full bg-[#537a65]" />
          ))}
        </div>
      </div>
    </div>
  )
}
