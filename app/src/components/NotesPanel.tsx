import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Section } from '../lib/content'
import { bookById } from '../lib/content'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'
import {
  addNote,
  deleteNote,
  exportData,
  importData,
  isBookmarked,
  notesFor,
  toggleBookmark,
  useStore,
} from '../lib/store'

type Props = {
  bookId: string
  chapter: number
  sections: Section[]
  lang: Lang
  activeV: number
  onJump: (v: number) => void
  variant?: 'rail' | 'sheet'
  onClose?: () => void
}

export default function NotesPanel({
  bookId,
  chapter,
  sections,
  lang,
  activeV,
  onJump,
  variant = 'rail',
  onClose,
}: Props) {
  const store = useStore()
  const notes = notesFor(store, bookId, chapter)
  const marks = store.bookmarks
  const [v, setV] = useState(activeV)
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => setV(activeV), [activeV])

  const save = () => {
    if (!text.trim()) return
    addNote(bookId, chapter, v, text)
    setText('')
    setStatus(lang === 'zh' ? '已儲存' : 'Saved')
    window.setTimeout(() => setStatus(''), 1500)
  }

  const doExport = () => {
    const blob = new Blob([exportData()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `cjb-notes-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const doImport = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const r = importData(String(reader.result || ''))
        setStatus(
          lang === 'zh'
            ? `已匯入 ${r.notes} 則筆記、${r.bookmarks} 個書籤`
            : `Imported ${r.notes} notes, ${r.bookmarks} bookmarks`,
        )
      } catch {
        setStatus(lang === 'zh' ? '匯入失敗：檔案格式不正確' : 'Import failed: invalid file')
      }
      window.setTimeout(() => setStatus(''), 4000)
    }
    reader.readAsText(file)
  }

  const fmt = (at: number) =>
    new Intl.DateTimeFormat(lang === 'zh' ? 'zh-TW' : 'en', { month: 'numeric', day: 'numeric' }).format(at)

  const body = (
    <>
      <div className="rail-block">
        <h2>{lang === 'zh' ? `我的筆記 · 第 ${chapter} 章` : `My notes · ch. ${chapter}`}</h2>
        <div className="notes-list">
          {!notes.length && (
            <p className="hint">{lang === 'zh' ? '這一章還沒有筆記。' : 'No notes in this chapter yet.'}</p>
          )}
          {notes.map((n) => (
            <div className="note-item" key={n.id}>
              <div className="note-head">
                <button className="note-ref" onClick={() => onJump(n.v)}>
                  {chapter}:{n.v}
                </button>
                <span className="note-date">{fmt(n.at)}</span>
                <button
                  className="note-del"
                  onClick={() => deleteNote(n.id)}
                  aria-label={lang === 'zh' ? '刪除筆記' : 'Delete note'}
                  title={lang === 'zh' ? '刪除筆記' : 'Delete note'}
                >
                  ×
                </button>
              </div>
              <p className="note-text">{n.text}</p>
            </div>
          ))}
        </div>

        <div className="composer">
          <div className="composer-head">
            <span>{lang === 'zh' ? '新增筆記' : 'New note'}</span>
            <select value={v} onChange={(e) => setV(Number(e.target.value))} aria-label={lang === 'zh' ? '經節' : 'Verse'}>
              {sections.map((s) => (
                <option key={s.v} value={s.v}>
                  {chapter}:{s.v}
                  {s.label ? ` · ${s.label}` : ''}
                </option>
              ))}
            </select>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={lang === 'zh' ? `在 ${chapter}:${v} 寫一則筆記…` : `Note on ${chapter}:${v}…`}
            rows={3}
          />
          <div className="composer-actions">
            <button className="btn" onClick={save} disabled={!text.trim()}>
              {lang === 'zh' ? '儲存筆記' : 'Save note'}
            </button>
            <span className="composer-status">{status}</span>
          </div>
        </div>
      </div>

      <div className="rail-block">
        <h2>{lang === 'zh' ? '書籤' : 'Bookmarks'}</h2>
        {!marks.length && <p className="hint">{lang === 'zh' ? '尚未加入書籤。' : 'No bookmarks yet.'}</p>}
        <ul className="mark-list">
          {marks.map((b) => {
            const book = bookById(b.bookId)
            const on = isBookmarked(store, b.bookId, b.chapter)
            return (
              <li key={`${b.bookId}-${b.chapter}`}>
                <Link to={`/read/${b.bookId}/${b.chapter}`} onClick={onClose}>
                  <span className="mark-star">{on ? '★' : '☆'}</span>
                  <span className="mark-name">
                    {book ? (lang === 'zh' ? book.zh : book.en) : b.bookId} {b.chapter}
                  </span>
                </Link>
                <button
                  className="note-del"
                  onClick={() => toggleBookmark(b.bookId, b.chapter)}
                  aria-label={lang === 'zh' ? '移除書籤' : 'Remove bookmark'}
                >
                  ×
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="rail-block data-block">
        <h2>{lang === 'zh' ? '資料' : 'Data'}</h2>
        <div className="data-actions">
          <button className="btn ghost" onClick={doExport}>
            {lang === 'zh' ? '匯出 JSON' : 'Export JSON'}
          </button>
          <button className="btn ghost" onClick={() => fileRef.current?.click()}>
            {lang === 'zh' ? '匯入' : 'Import'}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) doImport(f)
              e.target.value = ''
            }}
          />
        </div>
        <p className="hint">{lang === 'zh' ? '筆記與書籤儲存在此裝置。' : 'Notes and bookmarks stay on this device.'}</p>
      </div>
    </>
  )

  if (variant === 'rail') return <div className="notes-panel">{body}</div>

  return (
    <div className="notes-sheet-body">
      <div className="sheet-head">
        <span>{lang === 'zh' ? `我的筆記 · 第 ${chapter} 章` : `My notes · ch. ${chapter}`}</span>
        <button className="sheet-done" onClick={onClose}>
          {lang === 'zh' ? '完成' : 'Done'}
        </button>
      </div>
      <div className="notes-sheet-scroll">{body}</div>
    </div>
  )
}
