import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { Link } from 'react-router'
import { searchSlides } from '@/entities/study-catalog'

function groupBy<T, K>(items: T[], keyOf: (item: T) => K) {
  const groups = new Map<K, T[]>()
  for (const item of items) {
    const key = keyOf(item)
    const group = groups.get(key)
    if (group) group.push(item)
    else groups.set(key, [item])
  }
  return groups
}

function highlight(text: string, pattern: RegExp) {
  return text.split(pattern).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="rounded-sm bg-mint/20 text-mint-hover">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

function Results({ query, close }: { query: string; close: () => void }) {
  const matches = useMemo(() => searchSlides(query), [query])
  const [limit, setLimit] = useState(40)
  if (!query)
    return (
      <p className="px-5 py-7 text-center text-sm text-mist">
        Search titles, slide text, and code across all decks.
      </p>
    )
  if (!matches.length)
    return (
      <p role="status" className="px-5 py-7 text-center text-sm text-mist">
        No matching slides. Try fewer words or another term.
      </p>
    )

  const terms = query.split(/\s+/).sort((a, b) => b.length - a.length)
  const pattern = new RegExp(
    '(' + terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')',
    'gi',
  )
  const groups = groupBy(matches.slice(0, limit), (match) => match.category)
  return (
    <div className="min-h-0 overflow-y-auto overscroll-contain px-3 pb-3">
      <p role="status" className="px-2 pt-3 text-xs text-mist">
        {matches.length} matching {matches.length === 1 ? 'slide' : 'slides'}
      </p>
      {Array.from(groups, ([category, hits]) => (
        <section key={category.slug} className={category.palette}>
          <h2 className="mt-4 mb-2 px-2 text-xs font-bold tracking-wider text-(--accent) uppercase">
            {category.title}
          </h2>
          {Array.from(
            groupBy(hits, (hit) => hit.doc),
            ([doc, slides]) => (
              <div key={doc.path} className="mb-3">
                <h3 className="px-2 pb-1 text-sm font-bold">{highlight(doc.title, pattern)}</h3>
                {slides.map(({ slide, preview }) => (
                  <Link
                    key={slide.index}
                    to={doc.path + '#/' + slide.index}
                    onClick={close}
                    className="group block rounded-lg px-2 py-2 hover:bg-surface-hover focus-visible:bg-surface-hover focus-visible:outline-offset-0"
                  >
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <span className="shrink-0 rounded bg-surface-raised px-2 py-1 text-xs text-mist">
                        Slide {slide.index + 1}
                      </span>
                      <span className="wrap-anywhere">
                        {slide.index ? highlight(slide.title, pattern) : 'Overview'}
                      </span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden
                        className="ml-auto shrink-0 text-mist group-hover:text-mint"
                      />
                    </div>
                    <p className="mt-1 text-[13px]/5 wrap-anywhere text-mist">
                      {highlight(preview, pattern)}
                    </p>
                  </Link>
                ))}
              </div>
            ),
          )}
        </section>
      ))}
      {limit < matches.length && (
        <button
          type="button"
          data-more
          className="w-full rounded-lg bg-surface-raised py-2 text-sm font-bold text-mint hover:bg-surface-hover"
          onClick={() => setLimit(limit + 40)}
        >
          Show more slides
        </button>
      )}
    </div>
  )
}

export default function DeckSearch() {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  function open() {
    dialog.current?.showModal()
    input.current?.select()
  }
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        !event.shiftKey &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault()
        open()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  const close = () => dialog.current?.close()
  return (
    <>
      <button
        type="button"
        aria-label="Search decks"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k"
        onClick={open}
        className="ml-auto mr-2 inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-[13px] text-mist hover:border-line-hover hover:text-ink min-[641px]:w-60"
      >
        <Search size={16} aria-hidden />
        <span className="hidden min-[440px]:inline">Search decks</span>
        <kbd className="ml-auto hidden rounded border border-line px-1.5 text-xs min-[641px]:inline">
          {navigator.platform.includes('Mac') ? '⌘' : 'Ctrl +'} K
        </kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search decks"
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation()
          if (event.nativeEvent.isComposing) return
          if (event.key === 'Escape') {
            event.preventDefault()
            close()
          }
          if (event.key === 'Enter' && event.target === input.current) {
            event.preventDefault()
            event.currentTarget.querySelector('a')?.click()
          }
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            const items = Array.from(
              event.currentTarget.querySelectorAll<HTMLElement>('input, a, button[data-more]'),
            )
            const i = items.indexOf(document.activeElement as HTMLElement)
            event.preventDefault()
            items[i + (event.key === 'ArrowDown' ? 1 : -1)]?.focus()
          }
        }}
        className="mx-auto mt-[9dvh] w-[min(640px,94vw)] max-w-none overflow-hidden rounded-2xl border border-line bg-surface text-ink shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
      >
        <div className="flex max-h-[82dvh] flex-col">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <Search size={20} aria-hidden className="text-mint" />
            <input
              ref={input}
              type="search"
              maxLength={256}
              aria-label="Search slides"
              placeholder="Search decks…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 outline-hidden focus-visible:outline-none placeholder:text-mist"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={close}
              className="rounded-lg p-2 text-mist hover:bg-surface-hover"
            >
              <X size={18} aria-hidden />
            </button>
          </div>
          <Results key={query.trim()} query={query.trim()} close={close} />
        </div>
      </dialog>
    </>
  )
}
