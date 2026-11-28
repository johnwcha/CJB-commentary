import type { BookMeta } from '../lib/content'
import { groups } from '../lib/content'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'

type Props = {
  book: BookMeta
  chapter: number
  lang: Lang
  setLang: (l: Lang) => void
  toggleTheme: () => void
  bumpSize: (d: number) => void
  onSearch: () => void
  onMenu: () => void
}

export default function TopBar({ book, chapter, lang, setLang, toggleTheme, bumpSize, onSearch, onMenu }: Props) {
  const group = groups.find((g) => g.id === book.group)
  return (
    <div className="topbar">
      <button className="iconbtn menu-btn" onClick={onMenu} aria-label={t('menu', lang)}>
        ☰
      </button>
      <div className="crumb">
        <span>{t('newTestament', lang)}</span>
        <span>›</span>
        <span>{group ? (lang === 'zh' ? group.zh : group.en) : ''}</span>
        <span>›</span>
        <b>{lang === 'zh' ? book.zh : book.en}</b>
      </div>
      <div className="top-actions">
        <div className="seg" role="group" aria-label={t('language', lang)}>
          <button className={lang === 'zh' ? 'on' : ''} onClick={() => setLang('zh')}>
            中
          </button>
          <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>
            EN
          </button>
        </div>
        <button className="tool size-btn" onClick={() => bumpSize(-1)} aria-label="Smaller text">
          A−
        </button>
        <button className="tool size-btn" onClick={() => bumpSize(1)} aria-label="Larger text">
          A+
        </button>
        <button className="tool search-top" onClick={onSearch}>
          ⌕ <span className="search-top-label">{t('search', lang)}</span> <kbd>⌘K</kbd>
        </button>
        <button className="tool" onClick={toggleTheme} aria-label={t('theme', lang)}>
          ◐
        </button>
      </div>
    </div>
  )
}
