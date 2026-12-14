import { ArrowDown, ArrowRight, Layers2 } from 'lucide-react'
import { Link } from 'react-router'
import { categories } from '@/entities/study-catalog'
import type { Category } from '@/entities/study-catalog'
import { categoryIcon, libraryWidth, SectionHeading } from '@/shared/ui'
import DeckIllustration from './DeckIllustration'

function CategoryCard({ category }: { category: Category }) {
  const { icon: Icon, docs, slug, title, description, palette } = category
  const categoryPath = docs.length === 1 ? docs[0].path : `/categories/${slug}`
  return (
    <article
      className={`${palette} flex flex-col rounded-[15px] border border-line bg-paper px-[17px] pt-[17px] transition-[border-color,box-shadow] duration-200 hover:border-[#b6cbbb] hover:shadow-[0_6px_15px_#1e3d2710] motion-reduce:transition-none min-[641px]:min-h-[186px] min-[1051px]:min-h-[207px]`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={`${categoryIcon} size-[43px]`}>
          <Icon size={23} strokeWidth={1.85} aria-hidden />
        </span>
        <span className="rounded-full border border-[#e5ebe2] px-2 py-1 text-[11px] font-[650] whitespace-nowrap text-[#536559]">
          {docs.length} {docs.length === 1 ? 'deck' : 'decks'}
        </span>
      </div>
      <h3 className="mt-3 font-display text-xl/[1.15] font-extrabold tracking-[-.038em]">
        <Link
          to={categoryPath}
          className="underline-offset-[3px] hover:text-forest hover:underline"
        >
          {title}
        </Link>
      </h3>
      <p className="mt-[7px] mb-3 text-[13px]/[1.48] text-mist">{description}</p>
      <div className="mt-auto border-t border-[#e8ede6]">
        {docs[0] ? (
          <Link
            to={docs[0].path}
            className="group flex min-h-12 items-center gap-2 text-xs font-bold text-[#315a41]"
          >
            <Layers2 size={16} className="shrink-0" aria-hidden />
            <span className="underline-offset-[3px] group-hover:underline">{docs[0].title}</span>
            <ArrowRight
              size={16}
              className="ml-auto shrink-0 transition-transform duration-200 group-hover:translate-x-[3px] motion-reduce:transition-none"
              aria-hidden
            />
          </Link>
        ) : (
          <span className="inline-block py-3 text-sm text-mist">No decks yet</span>
        )}
      </div>
    </article>
  )
}

export function LibraryPage() {
  return (
    <main className={`${libraryWidth} pt-[22px] pb-10 min-[641px]:pt-9 min-[641px]:pb-16`}>
      <section className="relative isolate overflow-hidden rounded-2xl border border-[#dde7d8] bg-[linear-gradient(110deg,#edf2e8_22%,#e8f0e2_65%,#e4edde)] min-[641px]:flex min-[641px]:min-h-[357px] min-[641px]:items-center min-[641px]:rounded-[23px]">
        <div className="relative z-10 px-[21px] pt-[29px] min-[641px]:pt-[43px] min-[641px]:pr-0 min-[641px]:pb-11 min-[641px]:pl-[clamp(36px,5vw,66px)]">
          <p className="mb-[17px] flex items-center gap-[9px] text-[11px] font-[750] tracking-[.13em] text-[#3d674d] uppercase">
            <span className="size-[7px] rounded-full bg-[#4a8f64]" aria-hidden /> Interview
            preparation
          </p>
          <h1 className="font-display text-[clamp(36px,10.4vw,52px)] leading-[.99] font-extrabold tracking-[-.066em] min-[641px]:text-[clamp(43px,5vw,70px)]">
            Your interview
            <br />
            prep library<span className="text-[#49845d]">.</span>
          </h1>
          <p className="mt-3.5 max-w-[375px] text-sm/[1.65] text-[#495e50] min-[641px]:mt-5 min-[641px]:text-base/[1.65]">
            Pick a topic, open a deck, and practice explaining it in your own words.
          </p>
          <a
            className="mt-[15px] inline-flex items-center justify-center gap-2.5 rounded-lg bg-forest px-[15px] py-3 text-[13px] font-bold text-[#f8fff8] hover:bg-[#183f2c] min-[641px]:mt-6"
            href="#categories"
          >
            Explore categories <ArrowDown size={16} aria-hidden />
          </a>
        </div>
        <DeckIllustration />
      </section>
      <section
        className="mt-[27px] scroll-mt-[22px] min-[641px]:mt-[39px]"
        id="categories"
        aria-labelledby="category-title"
      >
        <SectionHeading
          id="category-title"
          title="Browse categories"
          count={`${categories.length} categories`}
        />
        <div className="grid grid-cols-1 gap-3 min-[641px]:grid-cols-2 min-[641px]:gap-4 min-[1051px]:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>
    </main>
  )
}
