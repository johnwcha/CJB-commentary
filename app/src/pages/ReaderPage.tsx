import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import TopBar from '../components/TopBar'
import Rail from '../components/Rail'
import ChapterView from '../components/ChapterView'
import SearchPalette from '../components/SearchPalette'
import { bookById, chapterOf, content } from '../lib/content'
import { t } from '../lib/i18n'
import { usePrefs } from '../lib/prefs'

export default function ReaderPage() {
  const { bookId = '', chapter: chapterParam = '1' } = useParams()
  const { lang, setLang, toggleTheme, bumpSize } = usePrefs()
  const book = bookById(bookId)
  const chapterNum = Number(chapterParam)
  const chapter = book ? chapterOf(book, chapterNum) : undefined
  const location = useLocation()

  const [drawer, setDrawer] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeV, setActiveV] = useState(1)
  const mainRef = useRef<HTMLElement>(null)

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
    setActiveV(chapter.sections[0]?.v ?? 1)
    const main = mainRef.current
    const target = (location.state as { target?: string } | null)?.target
    if (!main) return
    if (target) {
      const el = document.getElementById(target)
      if (el) main.scrollTo({ top: Math.max(0, el.offsetTop - 28) })
    } else {
      main.scrollTo({ top: 0 })
    }
    try {
      localStorage.setItem('cjb.last', `${bookId}/${chapter.n}`)
    } catch {}
  }, [bookId, chapterNum, chapter, location.state])

  useEffect(() => {
    const main = mainRef.current
    if (!main || !chapter) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const top = main.scrollTop + 140
        let current = chapter.sections[0]?.v ?? 1
        for (const s of chapter.sections) {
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
  }, [chapter])

  const jump = (v: number) => {
    const main = mainRef.current
    const el = document.getElementById(`v-${v}`)
    if (main && el) main.scrollTo({ top: Math.max(0, el.offsetTop - 28), behavior: 'smooth' })
  }

  if (!book || !chapter) {
    return (
      <div className="fallback">
        <h1>{t('notFound', lang)}</h1>
        <Link to="/read/titus/1">{lang === 'zh' ? '前往提多書' : 'Go to Titus'}</Link>
      </div>
    )
  }

  return (
    <>
      <div className="app">
        <Sidebar
          books={content.books}
          currentBookId={book.id}
          currentChapter={chapter.n}
          lang={lang}
          open={drawer}
          onClose={() => setDrawer(false)}
          onSearch={() => {
            setDrawer(false)
            setSearchOpen(true)
          }}
        />
        <main className="main" ref={mainRef}>
          <TopBar
            book={book}
            chapter={chapter.n}
            lang={lang}
            setLang={setLang}
            toggleTheme={toggleTheme}
            bumpSize={bumpSize}
            onSearch={() => setSearchOpen(true)}
            onMenu={() => setDrawer(true)}
          />
          <ChapterView book={book} chapter={chapter} lang={lang} />
        </main>
        <Rail chapter={chapter} lang={lang} activeV={activeV} onJump={jump} />
      </div>
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} lang={lang} />
    </>
  )
}
