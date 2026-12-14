import { ArrowLeft, ChevronRight, Layers2 } from 'lucide-react'
import { Link } from 'react-router'
import type { Category } from '@/entities/study-catalog'
import {
  backLink,
  categoryDescription,
  categoryHeading,
  categoryIcon,
  detailPage,
  SectionHeading,
} from '@/shared/ui'

export function CategoryPage({ category }: { category: Category }) {
  const Icon = category.icon
  const count = category.docs.length
  return (
    <main className={`${detailPage} ${category.palette}`}>
      <Link to="/" className={backLink}>
        <ArrowLeft size={17} aria-hidden /> All categories
      </Link>
      <span className={`${categoryIcon} mb-3 size-[52px]`}>
        <Icon size={27} aria-hidden />
      </span>
      <h1 className={categoryHeading}>{category.title}</h1>
      <p className={categoryDescription}>{category.description}</p>
      <section aria-labelledby="decks-title">
        <SectionHeading
          id="decks-title"
          title="Study decks"
          count={`${count} ${count === 1 ? 'deck' : 'decks'}`}
        />
        {count ? (
          <ul className="grid gap-3">
            {category.docs.map((doc) => (
              <li key={doc.slug}>
                <Link
                  to={doc.path}
                  className="flex items-center gap-[15px] rounded-xl border border-line bg-paper p-4 hover:border-[#a9c2b0]"
                >
                  <span className={`${categoryIcon} size-[43px]`}>
                    <Layers2 size={20} aria-hidden />
                  </span>
                  <span className="mr-auto grid gap-0.5">
                    <strong className="font-display text-[18px]/[normal] font-extrabold">
                      {doc.title}
                    </strong>
                    <small className="text-mist">
                      {doc.slides.length} {doc.slides.length === 1 ? 'slide' : 'slides'}
                    </small>
                  </span>
                  <ChevronRight size={21} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-mist">There are no documents in this category yet.</p>
        )}
      </section>
    </main>
  )
}
