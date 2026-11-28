import { Link } from 'react-router-dom'
import type { BookMeta } from '../lib/content'
import { groups } from '../lib/content'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'

export type NavTarget = { bookId: string; chapter: number; abbr: string; zh: string; en: string }

type Props = {
  book: BookMeta
  chapter: number
  lang: Lang
  toggleTheme: () => void
  bumpSize: (d: number) => void
  onSearch: () => void
  onMenu: () => void
  bookmarked: boolean
  onToggleBookmark: () => void
  onNotes: () => void
  noteCount: number
  onToc: () => void
  prev?: NavTarget
  next?: NavTarget
}

export default function TopBar({
  book,
  chapter,
  lang,
  toggleTheme,
  bumpSize,
  onSearch,
  onMenu,
  bookmarked,
  onToggleBookmark,
  onNotes,
  noteCount,
  onToc,
  prev,
  next,
}: Props) {
  const group = groups.find((g) => g.id === book.group)
  const name = (n: NavTarget) => (lang === 'zh' ? n.zh : n.en)
  const short = (n: NavTarget) => (lang === 'zh' ? n.abbr : n.en)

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
        <div className="pager" role="group" aria-label={lang === 'zh' ? '章節導覽' : 'Chapter navigation'}>
          {prev ? (
            <Link
              className="pager-btn"
              to={`/read/${prev.bookId}/${prev.chapter}`}
              title={`${lang === 'zh' ? '上一章' : 'Previous'}：${name(prev)} ${prev.chapter}`}
              aria-label={`${lang === 'zh' ? '上一章' : 'Previous chapter'}：${name(prev)} ${prev.chapter}`}
            >
              <span aria-hidden>←</span>
              <span className="pager-label">
                {short(prev)} {prev.chapter}
              </span>
            </Link>
          ) : (
            <span className="pager-btn disabled" aria-disabled="true" title={lang === 'zh' ? '沒有上一章' : 'No previous chapter'}>
              <span aria-hidden>←</span>
            </span>
          )}
          {next ? (
            <Link
              className="pager-btn"
              to={`/read/${next.bookId}/${next.chapter}`}
              title={`${lang === 'zh' ? '下一章' : 'Next'}：${name(next)} ${next.chapter}`}
              aria-label={`${lang === 'zh' ? '下一章' : 'Next chapter'}：${name(next)} ${next.chapter}`}
            >
              <span className="pager-label">
                {short(next)} {next.chapter}
              </span>
              <span aria-hidden>→</span>
            </Link>
          ) : (
            <span className="pager-btn disabled" aria-disabled="true" title={lang === 'zh' ? '沒有下一章' : 'No next chapter'}>
              <span aria-hidden>→</span>
            </span>
          )}
        </div>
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
