import { ArrowLeft, ChevronRight, Layers2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { codeChallengeCategory, codeChallenges } from '@/entities/study-catalog'
import type { Category } from '@/entities/study-catalog'
import {
  backLink,
  categoryDescription,
  categoryHeading,
  categoryIcon,
  detailPage,
  SectionHeading,
} from '@/shared/ui'
import bigOComplexityChart from '../assets/big-o-complexity-chart.png'

function CategoryListPage({
  category,
  sectionTitle,
  itemLabel,
  emptyMessage,
  itemIcon: ItemIcon,
  items,
  reference,
}: {
  category: Pick<Category, 'icon' | 'palette' | 'title' | 'description'>
  sectionTitle: string
  itemLabel: string
  emptyMessage: string
  itemIcon: typeof Layers2
  items: { path: string; title: string; description: string }[]
  reference?: ReactNode
}) {
  const { icon: Icon, palette, title, description } = category
  const count = items.length
  return (
    <main className={`${detailPage} ${palette}`}>
      <Link to="/" className={backLink}>
        <ArrowLeft size={17} aria-hidden /> All categories
      </Link>
      <span className={`${categoryIcon} mb-3 size-[52px]`}>
        <Icon size={27} aria-hidden />
      </span>
      <h1 className={categoryHeading}>{title}</h1>
      <p className={categoryDescription}>{description}</p>
      <div className={reference ? 'grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]' : undefined}>
        {reference && <div className="lg:col-start-2 lg:row-start-1">{reference}</div>}
        <section aria-labelledby="category-items-title" className="lg:col-start-1 lg:row-start-1">
          <SectionHeading
            id="category-items-title"
            title={sectionTitle}
            count={`${count} ${itemLabel}${count === 1 ? '' : 's'}`}
          />
          {count ? (
            <ul className="grid gap-3">
              {items.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="flex items-center gap-[15px] rounded-xl border border-line bg-surface p-4 hover:border-line-hover"
                  >
                    <span className={`${categoryIcon} size-[43px]`}>
                      <ItemIcon size={20} aria-hidden />
                    </span>
                    <span className="mr-auto grid gap-0.5">
                      <strong className="font-display text-[18px]/[normal] font-extrabold">
                        {item.title}
                      </strong>
                      <small className="text-mist">{item.description}</small>
                    </span>
                    <ChevronRight size={21} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-mist">{emptyMessage}</p>
          )}
        </section>
      </div>
    </main>
  )
}

export function CategoryPage({ category }: { category: Category }) {
  return (
    <CategoryListPage
      category={category}
      sectionTitle="Study decks"
      itemLabel="deck"
      emptyMessage="There are no documents in this category yet."
      itemIcon={Layers2}
      items={category.docs.map(({ path, title, slides }) => ({
        path,
        title,
        description: `${slides.length} ${slides.length === 1 ? 'slide' : 'slides'}`,
      }))}
    />
  )
}

export function CodeChallengeCategoryPage() {
  return (
    <CategoryListPage
      category={codeChallengeCategory}
      sectionTitle="Challenges"
      itemLabel="challenge"
      emptyMessage="There are no challenges in this category yet."
      itemIcon={codeChallengeCategory.icon}
      reference={
        <a
          href={bigOComplexityChart}
          target="_blank"
          rel="noreferrer"
          className="block overflow-hidden rounded-xl border border-line bg-surface hover:border-line-hover"
        >
          <img
            src={bigOComplexityChart}
            alt="Big-O complexity chart comparing constant, logarithmic, linear, linearithmic, quadratic, exponential, and factorial growth. Open full-size chart in a new tab."
            width={1478}
            height={968}
            className="h-auto w-full"
          />
        </a>
      }
      items={codeChallenges.map(({ path, title, language }) => ({
        path,
        title,
        description: language === 'typescript' ? 'TypeScript' : language,
      }))}
    />
  )
}
