import { Link } from 'react-router-dom'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'

export type NavTarget = { bookId: string; chapter: number; abbr: string; zh: string; en: string }

type Props = {
  lang: Lang
  onMenu: () => void
  onToc: () => void
  onSearch: () => void
  current: NavTarget
  onChapterPicker: () => void
  prev?: NavTarget
  next?: NavTarget
}

export default function TopBar({ lang, onMenu, onToc, onSearch, current, onChapterPicker, prev, next }: Props) {
  const name = (n: NavTarget) => (lang === 'zh' ? n.zh : n.en)
  const short = (n: NavTarget) => (lang === 'zh' ? n.abbr : n.en)

  return (
    <div className="topbar">
      <button className="iconbtn menu-btn" onClick={onMenu} aria-label={t('menu', lang)} title={t('menu', lang)}>
        ☰
      </button>
      <button className="chapter-picker-trigger" onClick={onChapterPicker} aria-haspopup="dialog"
        aria-label={`${lang === 'zh' ? '選擇書卷與章節' : 'Choose book and chapter'}: ${name(current)} ${current.chapter}`}>
        <span>{name(current)}</span><span className="current-chapter">{current.chapter}</span><span aria-hidden>▾</span>
      </button>
      <button className="tool toc-top" onClick={onToc} title={lang === 'zh' ? '本章導覽' : 'Contents'}>
        {lang === 'zh' ? '目錄' : 'Contents'}
      </button>
      <button className="tool search-top" onClick={onSearch} aria-label={t('search', lang)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" />
        </svg>
        <span className="search-top-label">{t('search', lang)}</span> <kbd>⌘K</kbd>
      </button>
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
      </div>
    </div>
  )
}
