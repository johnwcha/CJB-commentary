import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import SearchPalette from '../components/SearchPalette'
import { content } from '../lib/content'
import { t } from '../lib/i18n'
import { usePrefs } from '../lib/prefs'

export default function GlossaryPage() {
  const { lang, setLang, toggleTheme } = usePrefs()
  const [drawer, setDrawer] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [html, setHtml] = useState<string | null>(null)
  const last = (() => {
    try {
      return localStorage.getItem('cjb.last') || 'titus/1'
    } catch {
      return 'titus/1'
    }
  })()

  useEffect(() => {
    document.title = lang === 'zh' ? '術語表 · CJB 註釋' : 'Glossary · CJB Commentary'
  }, [lang])

  useEffect(() => {
    let alive = true
    import('../generated/glossary.json').then((m) => {
      if (alive) setHtml((m.default as { html: string }).html)
    })
    return () => {
      alive = false
    }
  }, [])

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

  return (
    <>
    <div className="app glossary-app">
      <Sidebar
        books={content.books}
        lang={lang}
        open={drawer}
        onClose={() => setDrawer(false)}
        onSearch={() => {
          setDrawer(false)
          setSearchOpen(true)
        }}
      />
      <main className="main">
        <div className="topbar">
          <button className="iconbtn menu-btn" onClick={() => setDrawer(true)} aria-label={t('menu', lang)}>
            ☰
          </button>
          <div className="crumb">
            <Link to={`/read/${last}`}>← {t('back', lang)}</Link>
          </div>
          <div className="top-actions">
            <div className="seg">
              <button className={lang === 'zh' ? 'on' : ''} onClick={() => setLang('zh')}>
                中
              </button>
              <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>
                EN
              </button>
            </div>
            <button className="tool" onClick={toggleTheme} aria-label={t('theme', lang)}>
              ◐
            </button>
          </div>
        </div>
        <article className="sheet glossary">
          <div className="kicker">{t('glossary', lang)}</div>
          <h1 className="title">{lang === 'zh' ? '術語表' : 'Glossary'}</h1>
          {html ? (
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <p className="loading">{lang === 'zh' ? '載入中…' : 'Loading…'}</p>
          )}
        </article>
      </main>
    </div>
    <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} lang={lang} />
    </>
  )
}
