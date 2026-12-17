import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import Reveal from 'reveal.js'
import type { RevealApi } from 'reveal.js'
import './reveal.css'
import type { Category, StudyDoc } from '@/entities/study-catalog'
import { backLink, detailPage } from '@/shared/ui'
import StudySlide from './StudySlide'

const fullscreenButton =
  'inline-flex items-center justify-center gap-2.5 rounded-lg border border-line bg-surface px-[11px] py-2 text-[13px] font-bold text-mint hover:bg-surface-hover'
const navButton =
  'inline-flex min-h-9 items-center justify-center gap-[5px] rounded-[7px] border border-line px-[9px] text-[13px] font-bold text-mint enabled:hover:bg-surface-hover disabled:opacity-[.42]'
const keyboardKey = 'inline-block rounded border border-line px-1 py-px'
const errorMessage = 'mb-2 text-[13px] text-danger'

export default function DocumentPage({ category, doc }: { category: Category; doc: StudyDoc }) {
  const location = useLocation()
  const viewer = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const deck = useRef<RevealApi | null>(null)
  const [current, setCurrent] = useState(1)
  const [ready, setReady] = useState(false)
  const [deckError, setDeckError] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState(false)

  useEffect(() => {
    const element = stage.current
    if (!element) return

    let disposed = false
    let observer: ResizeObserver | undefined

    async function initialize(element: HTMLDivElement) {
      // Defer setup so React's development effect replay can cancel the first mount.
      await Promise.resolve()
      if (disposed) return

      try {
        const instance = new Reveal(element, {
          embedded: true,
          width: 960,
          height: 540,
          margin: 0,
          minScale: 0.1,
          maxScale: 3,
          center: false,
          controls: false,
          progress: false,
          respondToHashChanges: false,
          scrollActivationWidth: 0,
          keyboard: false,
          overview: false,
          transition: 'none',
        })
        await instance.initialize()
        if (disposed) {
          instance.destroy()
          return
        }

        const updateSlide = () => setCurrent(instance.getIndices().h + 1)
        instance.on('slidechanged', updateSlide)
        observer = new ResizeObserver(() => instance.layout())
        observer.observe(element)
        deck.current = instance
        updateSlide()
        setReady(true)
      } catch {
        if (!disposed) setDeckError(true)
      }
    }

    void initialize(element)
    return () => {
      disposed = true
      observer?.disconnect()
      deck.current?.destroy()
      deck.current = null
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    const index = Number(location.hash.match(/^#\/(\d+)$/)?.[1] ?? 0)
    deck.current?.slide(index < doc.slides.length ? index : 0)
  }, [ready, location, doc.slides.length])

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(document.fullscreenElement === viewer.current)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        !deck.current ||
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return
      if (event.key === 'ArrowLeft') deck.current.prev()
      else if (event.key === 'ArrowRight') deck.current.next()
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  async function toggleFullscreen() {
    try {
      if (fullscreen) await document.exitFullscreen()
      else await viewer.current?.requestFullscreen()
      setFullscreenError(false)
    } catch {
      setFullscreenError(true)
    }
  }

  return (
    <main className={`${detailPage} ${category.palette}`}>
      <Link to={`/categories/${category.slug}`} className={backLink}>
        <ArrowLeft size={17} aria-hidden /> {category.title}
      </Link>
      <div className="mb-4 flex items-center justify-between gap-3 min-[641px]:items-end">
        <h1 className="font-display text-[clamp(22px,3.2vw,30px)] leading-[1.15] font-extrabold tracking-[-.045em]">
          {doc.title}
        </h1>
        {document.fullscreenEnabled && (
          <button
            type="button"
            className={fullscreenButton}
            aria-label="Fullscreen"
            onClick={toggleFullscreen}
          >
            <Maximize size={16} aria-hidden />{' '}
            <span className="hidden min-[641px]:inline">Fullscreen</span>
          </button>
        )}
      </div>
      {fullscreenError && (
        <p className={errorMessage} role="status">
          Fullscreen is unavailable in this browser.
        </p>
      )}
      {deckError && (
        <p className={errorMessage} role="status">
          The deck could not load. Refresh the page to try again.
        </p>
      )}
      <div
        className={`overflow-hidden bg-surface ${fullscreen ? 'flex flex-col' : 'rounded-[15px] border border-line'}`}
        ref={viewer}
        aria-label="Presentation"
      >
        <div className={`@container ${fullscreen ? 'min-h-0 flex-1' : 'aspect-video'}`}>
          <div className="reveal size-full bg-canvas" ref={stage}>
            <div className="slides text-left">
              {doc.slides.map((markdown, index) => (
                <StudySlide
                  key={index}
                  title={category.title}
                  markdown={markdown}
                  highlights={doc.highlights}
                  opening={index === 0}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="relative flex items-center justify-center gap-2.5 border-t border-line px-[13px] py-[9px]">
          <span className="absolute left-[13px] hidden text-[11px] text-mist min-[641px]:inline">
            <kbd className={keyboardKey}>←</kbd> <kbd className={keyboardKey}>→</kbd> to navigate
          </span>
          <div
            className={`flex min-h-[38px] items-center justify-center gap-3 ${fullscreen ? 'max-[431px]:mr-9' : ''}`}
            role="group"
            aria-label="Slide navigation"
          >
            <button
              type="button"
              className={navButton}
              disabled={!ready || current <= 1}
              onClick={() => deck.current?.prev()}
            >
              <ChevronLeft size={18} aria-hidden /> <span>Previous</span>
            </button>
            <span
              className="min-w-[35px] text-center text-[13px] text-mist tabular-nums"
              aria-live="polite"
            >
              {current} / {doc.slides.length}
            </span>
            <button
              type="button"
              className={navButton}
              disabled={!ready || current >= doc.slides.length}
              onClick={() => deck.current?.next()}
            >
              <span>Next</span> <ChevronRight size={18} aria-hidden />
            </button>
          </div>
          {fullscreen && (
            <button
              type="button"
              className={`${fullscreenButton} absolute right-3`}
              aria-label="Exit fullscreen"
              onClick={toggleFullscreen}
            >
              <Minimize size={16} aria-hidden />{' '}
              <span className="hidden min-[641px]:inline">Exit fullscreen</span>
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
