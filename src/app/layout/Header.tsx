import { useEffect } from 'react'
import { BookOpen, Presentation } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { libraryWidth } from '@/shared/ui'

export default function Header() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <header className="h-[61px] border-b border-[#e3e9df] min-[641px]:h-[72px]">
      <div className={`${libraryWidth} flex h-full items-center justify-between`}>
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-display text-2xl/none font-extrabold tracking-[-.055em]"
        >
          <span className="grid size-[34px] place-items-center rounded-[9px] bg-forest text-[#f2f8ec]">
            <Presentation size={18} aria-hidden />
          </span>
          Prepdesk<span className="-ml-2.5 text-[#438260]">.</span>
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[#dce7dc] bg-[#edf3eb] px-3 py-2 text-[13px] font-[650] text-[#325440] hover:bg-[#e2eee1]"
        >
          <BookOpen size={16} aria-hidden /> Library
        </Link>
      </div>
    </header>
  )
}
