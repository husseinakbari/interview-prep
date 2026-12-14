export function SectionHeading({ id, title, count }: { id: string; title: string; count: string }) {
  return (
    <div className="mb-[15px] flex items-baseline justify-between gap-3">
      <h2
        id={id}
        className="font-display text-[22px]/[1.2] font-extrabold tracking-[-.038em] min-[641px]:text-[27px]"
      >
        {title}
      </h2>
      <span className="shrink-0 text-[12px] font-[550] text-[#5c6e61] min-[641px]:text-[13px]">
        {count}
      </span>
    </div>
  )
}
