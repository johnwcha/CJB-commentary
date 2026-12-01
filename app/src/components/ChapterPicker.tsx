import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { bookById, content, groups } from '../lib/content'
import type { Lang } from '../lib/prefs'

type Props = { bookId: string; chapter: number; lang: Lang; onClose: () => void; onToc: () => void }

export default function ChapterPicker({ bookId, chapter, lang, onClose, onToc }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [selectedBook, setSelectedBook] = useState(bookId)
  const book = bookById(selectedBook)!

  useEffect(() => {
    const dialog = dialogRef.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={dialogRef} className="chapter-dialog" aria-labelledby="chapter-picker-title"
      onCancel={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="chapter-picker-body">
        <div className="sheet-head">
          <h2 id="chapter-picker-title">{lang === 'zh' ? '選擇書卷與章節' : 'Choose book and chapter'}</h2>
          <button className="sheet-done" onClick={onClose}>{lang === 'zh' ? '關閉' : 'Close'}</button>
        </div>
        <div className="chapter-picker-content">
          <label htmlFor="picker-book">{lang === 'zh' ? '書卷' : 'Book'}</label>
          <select id="picker-book" value={selectedBook} onChange={(e) => setSelectedBook(e.target.value)}>
            {groups.map((g) => (
              <optgroup key={g.id} label={lang === 'zh' ? g.zh : g.en}>
                {content.books.filter((b) => b.group === g.id).map((b) => (
                  <option key={b.id} value={b.id} disabled={!b.chapters.length}>
                    {lang === 'zh' ? b.zh : b.en}{!b.chapters.length ? (lang === 'zh' ? ' · 尚未翻譯' : ' · Unavailable') : ''}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <p>{lang === 'zh' ? '章節' : 'Chapter'}</p>
          <nav className="chapter-grid" aria-label={lang === 'zh' ? '選擇章節' : 'Choose chapter'}>
            {book.chapters.map((c) => (
              <Link key={c.n} to={`/read/${book.id}/${c.n}`} onClick={onClose}
                aria-label={`${lang === 'zh' ? book.zh : book.en} ${c.n}`}
                aria-current={book.id === bookId && c.n === chapter ? 'page' : undefined}>
                {c.n}
              </Link>
            ))}
          </nav>
          <button className="picker-toc" onClick={() => { onClose(); onToc() }}>
            {lang === 'zh' ? '本章導覽' : 'Contents of current chapter'} →
          </button>
        </div>
      </div>
    </dialog>
  )
}
