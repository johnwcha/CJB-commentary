import { Link } from 'react-router-dom'
import { content, type BookMeta } from '../lib/content'
import { groups } from '../lib/content'
import { t } from '../lib/i18n'
import { isBookmarked, noteCounts, toggleBookmark, useStore } from '../lib/store'
import { usePrefs } from '../lib/prefs'
import PwaPanel from './PwaPanel'
import type { Lang } from '../lib/prefs'

type Props = {
  books: BookMeta[]
  currentBookId?: string
  currentChapter?: number
  lang: Lang
  open: boolean
  onClose: () => void
  onSearch: () => void
  onNotes?: () => void
}

export default function Sidebar({
  books,
  currentBookId,
  currentChapter,
  lang,
  open,
  onClose,
  onSearch,
  onNotes,
}: Props) {
  const store = useStore()
  const { setLang, toggleTheme, bumpSize, display, layout, setDisplay, setLayout } = usePrefs()
  const bookmarked = currentBookId && currentChapter ? isBookmarked(store, currentBookId, currentChapter) : false
  const count =
    currentBookId && currentChapter
      ? Object.values(noteCounts(store, currentBookId, currentChapter)).reduce((a, b) => a + b, 0)
      : 0
  const last = store.last
  const resume =
    last &&
    books.find((b) => b.id === last.bookId && b.translated && b.chapters.some((c) => c.n === last.chapter))
      ? last
      : null
  const resumeBook = resume ? books.find((b) => b.id === resume.bookId) : undefined

  return (
    <>
      <div className={`drawer-scrim ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`side ${open ? 'open' : ''}`}>
        <div className="brand">
          <Link to="/" className="mark" onClick={onClose}>
            CJB 註釋
          </Link>
          <div className="sub">Jewish New Testament Commentary</div>
          <div
            className="seg brand-lang"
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
        </div>
        <div className="side-tools">
          <button className="searchbtn" onClick={onSearch}>
            <span aria-hidden>⌕</span>
            <span>{t('search', lang)}</span>
            <kbd>⌘K</kbd>
          </button>
        </div>
        <div className="side-utils">
          <button className="util" onClick={toggleTheme} title={t('theme', lang)} aria-label={t('theme', lang)}>
            ◐
          </button>
          <button className="util" onClick={() => bumpSize(-1)} title={lang === 'zh' ? '縮小字級' : 'Smaller text'} aria-label="Smaller text">
            A−
          </button>
          <button className="util" onClick={() => bumpSize(1)} title={lang === 'zh' ? '放大字級' : 'Larger text'} aria-label="Larger text">
            A+
          </button>
          {currentBookId && currentChapter && (
            <button
              className={`util ${bookmarked ? 'on' : ''}`}
              onClick={() => toggleBookmark(currentBookId, currentChapter)}
              aria-pressed={bookmarked}
              title={
                lang === 'zh'
                  ? bookmarked
                    ? '移除書籤'
                    : '加入書籤'
                  : bookmarked
                    ? 'Remove bookmark'
                    : 'Bookmark chapter'
              }
            >
              {bookmarked ? '★' : '☆'}
            </button>
          )}
          {currentBookId && currentChapter && onNotes && (
            <button
              className="util"
              onClick={onNotes}
              title={lang === 'zh' ? '我的筆記' : 'My notes'}
              aria-label={lang === 'zh' ? '我的筆記' : 'My notes'}
            >
              ✎{count > 0 ? ` ${count}` : ''}
            </button>
          )}
        </div>
        <div className="display-block">
          <h2>{t('display', lang)}</h2>
          <div className="modes" role="group" aria-label={t('display', lang)}>
            <button
              type="button"
              className={display === 'zh' ? 'on' : ''}
              aria-pressed={display === 'zh'}
              onClick={() => setDisplay('zh')}
            >
              {t('chinese', lang)}
            </button>
            <button
              type="button"
              className={display === 'en' ? 'on' : ''}
              aria-pressed={display === 'en'}
              onClick={() => setDisplay('en')}
            >
              {t('english', lang)}
            </button>
            <button
              type="button"
              className={display === 'both' ? 'on' : ''}
              aria-pressed={display === 'both'}
              onClick={() => setDisplay('both')}
            >
              {t('bothLangs', lang)}
            </button>
          </div>
          {display === 'both' && (
            <div className="layouts" role="group" aria-label={lang === 'zh' ? '對照方式' : 'Layout'}>
              <button
                type="button"
                className={layout === 'stack' ? 'on' : ''}
                aria-pressed={layout === 'stack'}
                onClick={() => setLayout('stack')}
              >
                {t('stacked', lang)}
              </button>
              <button
                type="button"
                className={layout === 'columns' ? 'on' : ''}
                aria-pressed={layout === 'columns'}
                onClick={() => setLayout('columns')}
              >
                {t('columns', lang)}
              </button>
            </div>
          )}
          <p className="hint">
            {lang === 'zh' ? '英文為 Stern 原文；中文為譯註。' : 'English is Stern’s source text; Chinese is the translation.'}
          </p>
        </div>
        <div className="side-scroll">
          {resume && resumeBook && (
            <Link
              className="resume"
              to={`/read/${resume.bookId}/${resume.chapter}`}
              onClick={onClose}
            >
              <span className="resume-lbl">{lang === 'zh' ? '繼續閱讀' : 'Continue'}</span>
              <span className="resume-name">
                {lang === 'zh' ? resumeBook.zh : resumeBook.en} {resume.chapter}
              </span>
            </Link>
          )}
          {groups.map((g) => {
            const list = books.filter((b) => b.group === g.id)
            if (!list.length) return null
            return (
              <div className="group" key={g.id}>
                <h2>{lang === 'zh' ? g.zh : g.en}</h2>
                {list.map((b) =>
                  b.translated ? (
                    <div key={b.id}>
                      <Link
                        to={`/read/${b.id}/1`}
                        className={`book ${b.id === currentBookId ? 'active' : ''}`}
                        aria-current={b.id === currentBookId ? 'page' : undefined}
                        onClick={onClose}
                      >
                        <i className="dot" />
                        <span className="n">{lang === 'zh' ? b.zh : b.en}</span>
                        <span className="c">{b.chapters.length}</span>
                      </Link>
                      {b.id === currentBookId && (
                        <div className="chapters">
                          {b.chapters.map((c) => (
                            <Link
                              key={c.n}
                              to={`/read/${b.id}/${c.n}`}
                              className={c.n === currentChapter ? 'on' : ''}
                              aria-current={c.n === currentChapter ? 'page' : undefined}
                              onClick={onClose}
                            >
                              <span>{t('chapter', lang, { n: c.n })}</span>
                              <span>{c.sectionCount} {lang === 'zh' ? '註' : 'notes'}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <button key={b.id} className="book" disabled title={t('untranslated', lang)}>
                      <i className="dot" />
                      <span className="n">{lang === 'zh' ? b.zh : b.en}</span>
                      <span className="c">{b.chapterCount}</span>
                    </button>
                  ),
                )}
              </div>
            )
          })}
        </div>
        <PwaPanel />
        <div className="side-foot">
          <span>
            {contentStats()} <span>{lang === 'zh' ? '章' : 'ch.'}</span>
          </span>
          <span>v1.0</span>
        </div>
      </aside>
    </>
  )
}

function contentStats() {
  return `${content.stats.translated} / ${content.stats.total}`
}
