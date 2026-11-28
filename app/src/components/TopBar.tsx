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
  bookmarked: boolean
  onToggleBookmark: () => void
  onNotes: () => void
  noteCount: number
  onToc: () => void
}

export default function TopBar({
  book,
  chapter,
  lang,
  setLang,
  toggleTheme,
  bumpSize,
  onSearch,
  onMenu,
  bookmarked,
  onToggleBookmark,
  onNotes,
  noteCount,
  onToc,
}: Props) {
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
        <button className="tool toc-top" onClick={onToc} title={lang === 'zh' ? '本章導覽' : 'Contents'}>
          {lang === 'zh' ? '目錄' : 'Contents'}
        </button>
        <button
          className={`tool star ${bookmarked ? 'on' : ''}`}
          onClick={onToggleBookmark}
          aria-pressed={bookmarked}
          title={lang === 'zh' ? (bookmarked ? '移除書籤' : '加入書籤') : bookmarked ? 'Remove bookmark' : 'Bookmark chapter'}
        >
          {bookmarked ? '★' : '☆'}
        </button>
        <div
          className="seg"
          role="group"
          aria-label={lang === 'zh' ? '介面語言（註釋內容為中文）' : 'Interface language (commentary stays Chinese)'}
          title={lang === 'zh' ? '切換介面語言；註釋內容為中文' : 'Switch interface language; commentary stays Chinese'}
        >
          <button
            type="button"
            className={lang === 'zh' ? 'on' : ''}
            aria-pressed={lang === 'zh'}
            onClick={() => setLang('zh')}
          >
            中
          </button>
          <button
            type="button"
            className={lang === 'en' ? 'on' : ''}
            aria-pressed={lang === 'en'}
            onClick={() => setLang('en')}
          >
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
        <button className="tool notes-top" onClick={onNotes} title={lang === 'zh' ? '我的筆記' : 'My notes'}>
          ✎{noteCount > 0 ? ` ${noteCount}` : ''}
        </button>
        <button className="tool" onClick={toggleTheme} aria-label={t('theme', lang)}>
          ◐
        </button>
      </div>
    </div>
  )
}
