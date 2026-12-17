import { useEffect } from 'react'
import { BookOpen, Presentation } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { libraryWidth } from '@/shared/ui'
import DeckSearch from './DeckSearch'

export default function Header() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <header className="h-[61px] border-b border-line min-[641px]:h-[72px]">
      <div className={`${libraryWidth} flex h-full items-center justify-between`}>
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-display text-2xl/none font-extrabold tracking-[-.055em]"
        >
          <span className="grid size-[34px] place-items-center rounded-[9px] bg-mint text-on-mint">
            <Presentation size={18} aria-hidden />
          </span>
          Prepdesk<span className="-ml-2.5 text-mint">.</span>
        </Link>
        <DeckSearch />
        <Link
          to="/"
          aria-label="Library"
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-raised px-3 py-2 text-[13px] font-[650] text-mint hover:bg-surface-hover"
        >
          <BookOpen size={16} aria-hidden />{' '}
          <span className="hidden min-[380px]:inline">Library</span>
        </Link>
      </div>
    </header>
  )
}
