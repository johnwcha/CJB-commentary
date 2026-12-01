import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import TopBar from '../components/TopBar'
import ChapterPicker from '../components/ChapterPicker'
import Rail from '../components/Rail'
import ChapterView from '../components/ChapterView'
import SearchPalette from '../components/SearchPalette'
import NotesPanel from '../components/NotesPanel'
import { bookById, content, flatChapters, loadBook, type BookData } from '../lib/content'
import { t } from '../lib/i18n'
import { noteCounts, setLast, useStore } from '../lib/store'
import { useMediaQuery } from '../lib/useMediaQuery'
import { usePrefs } from '../lib/prefs'

export default function ReaderPage() {
  const { bookId = '', chapter: chapterParam = '1' } = useParams()
  const { lang, display, layout } = usePrefs()
  const store = useStore()
  const narrow = useMediaQuery('(max-width: 1180px)')
  const small = useMediaQuery('(max-width: 860px)')
  const meta = bookById(bookId)
  const chapterNum = Number(chapterParam)
  const location = useLocation()

  const [book, setBook] = useState<BookData | null>(null)
  const [loading, setLoading] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [tocOpen, setTocOpen] = useState(false)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [sideOpen, setSideOpen] = useState(() => {
    try {
      return localStorage.getItem('cjb.sidebar') !== '0'
    } catch {
      return true
    }
  })
  const [activeV, setActiveV] = useState(1)
  const mainRef = useRef<HTMLElement>(null)

  const chapter = book?.chapters.find((c) => c.n === chapterNum)
  const flatIndex = flatChapters.findIndex((x) => x.bookId === bookId && x.chapter === chapterNum)
  const prev = flatIndex > 0 ? flatChapters[flatIndex - 1] : undefined
  const next = flatIndex >= 0 && flatIndex < flatChapters.length - 1 ? flatChapters[flatIndex + 1] : undefined
  const visibleSections = useMemo(
    () =>
      chapter
        ? chapter.sections.filter((s) =>
            display === 'zh' ? Boolean(s.html) : display === 'en' ? Boolean(s.enHtml) : Boolean(s.html || s.enHtml),
          )
        : [],
    [chapter, display],
  )
  const counts = noteCounts(store, bookId, chapterNum)

  useEffect(() => {
    setBook(null)
    setLoading(Boolean(meta?.translated))
    if (!meta?.translated) return
    let alive = true
    loadBook(bookId).then((d) => {
      if (!alive) return
      setBook(d ?? null)
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [bookId, meta?.translated])

  useEffect(() => {
    if (!meta) return
    document.title =
      lang === 'zh' ? `${meta.zh} ${chapterNum} · CJB 註釋` : `${meta.en} ${chapterNum} · CJB Commentary`
  }, [meta, chapterNum, lang])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((v) => !v)
      }
      if (e.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!chapter) return
    setActiveV(visibleSections[0]?.v ?? 1)
    const main = mainRef.current
    const target = (location.state as { target?: string } | null)?.target
    if (!main) return
    if (target) {
      const el = document.getElementById(target)
      if (el) main.scrollTo({ top: Math.max(0, el.offsetTop - (main.querySelector('.topbar')?.clientHeight ?? 60) - 16) })
    } else {
      main.scrollTo({ top: 0 })
    }
    setLast(bookId, chapter.n)
  }, [bookId, chapter, location.state])

  useEffect(() => {
    const main = mainRef.current
    if (!main || !chapter) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const top = main.scrollTop + 140
        let current = visibleSections[0]?.v ?? 1
        for (const s of visibleSections) {
          const el = document.getElementById(`v-${s.v}`)
          if (el && el.offsetTop <= top) current = s.v
        }
        setActiveV(current)
      })
    }
    main.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      main.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [chapter, visibleSections])

  const toggleMenu = () => {
    if (narrow) setDrawer((v) => !v)
    else setSideOpen((v) => !v)
  }

  useEffect(() => {
    try {
      localStorage.setItem('cjb.sidebar', sideOpen ? '1' : '0')
    } catch {}
  }, [sideOpen])

  const jump = (v: number) => {
    const main = mainRef.current
    const el = document.getElementById(`v-${v}`)
    if (main && el) main.scrollTo({ top: Math.max(0, el.offsetTop - (main.querySelector('.topbar')?.clientHeight ?? 60) - 16), behavior: 'smooth' })
  }

  if (!meta) {
    return (
      <div className="fallback">
        <h1>{t('notFound', lang)}</h1>
        <Link to="/read/titus/1">{lang === 'zh' ? '前往提多書' : 'Go to Titus'}</Link>
      </div>
    )
  }

  return (
    <>
      <button className="skip" onClick={() => mainRef.current?.focus()}>
        {lang === 'zh' ? '跳至內容' : 'Skip to content'}
      </button>
      <div className={`app ${!narrow && !sideOpen ? 'side-collapsed' : ''}`}>
        <Sidebar
          books={content.books}
          currentBookId={meta.id}
          currentChapter={chapterNum}
          lang={lang}
          open={drawer}
          onClose={() => setDrawer(false)}
          onSearch={() => {
            setDrawer(false)
            setSearchOpen(true)
          }}
          onNotes={() => {
            setDrawer(false)
            setNotesOpen(true)
          }}
        />
        <main className="main" id="main-content" tabIndex={-1} ref={mainRef}>
          <TopBar
            lang={lang}
            current={{ bookId, chapter: chapterNum, abbr: meta.abbr, zh: meta.zh, en: meta.en }}
            onChapterPicker={() => setPickerOpen(true)}
            onSearch={() => setSearchOpen(true)}
            onMenu={toggleMenu}
            onToc={() => setTocOpen(true)}
            prev={prev}
            next={next}
          />
          {chapter ? (
            <ChapterView
              book={meta}
              chapter={chapter}
              sections={visibleSections}
              lang={lang}
              display={display}
              layout={small ? 'stack' : layout}
              noteCounts={counts}
            />
          ) : (
            <article className="sheet">
              <p className="loading">{loading ? (lang === 'zh' ? '載入中…' : 'Loading…') : t('notFound', lang)}</p>
            </article>
          )}
        </main>
        {chapter && !narrow && (
          <Rail
            bookId={meta.id}
            chapter={chapter}
            sections={visibleSections}
            lang={lang}
            activeV={activeV}
            onJump={jump}
          />
        )}
      </div>
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} lang={lang} />
      {pickerOpen && <ChapterPicker bookId={bookId} chapter={chapterNum} lang={lang}
        onClose={() => setPickerOpen(false)} onToc={() => setTocOpen(true)} />}
      {tocOpen && chapter && (
        <div className="sheet-wrap open" onClick={() => setTocOpen(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div className="notes-sheet-body">
              <div className="sheet-head">
                <span>{lang === 'zh' ? '本章導覽' : 'Contents'}</span>
                <button className="sheet-done" onClick={() => setTocOpen(false)}>
                  {lang === 'zh' ? '完成' : 'Done'}
                </button>
              </div>
              <div className="notes-sheet-scroll">
                <ul className="toc">
                  {visibleSections.map((s) => (
                    <li key={s.v}>
                      <button
                        className={s.v === activeV ? 'on' : ''}
                        onClick={() => {
                          setTocOpen(false)
                          jump(s.v)
                        }}
                      >
                        <span>
                          {chapter.n}:{s.v}
                        </span>
                        <span className="toc-label">{s.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
      {notesOpen && chapter && (
        <div className="sheet-wrap open" onClick={() => setNotesOpen(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <NotesPanel
              bookId={meta.id}
              chapter={chapter.n}
              sections={visibleSections}
              lang={lang}
              activeV={activeV}
              onJump={(v) => {
                setNotesOpen(false)
                jump(v)
              }}
              variant="sheet"
              onClose={() => setNotesOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  )
}
