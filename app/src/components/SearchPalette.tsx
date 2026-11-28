import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadSearchIndex, search, type SearchRow } from '../lib/search'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'

type Props = { open: boolean; onClose: () => void; lang: Lang }

export default function SearchPalette({ open, onClose, lang }: Props) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [rows, setRows] = useState<SearchRow[] | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const hits = useMemo(() => (rows ? search(rows, q) : []), [rows, q])

  useEffect(() => {
    if (!open) return
    setQ('')
    setSel(0)
    const id = window.setTimeout(() => inputRef.current?.focus(), 30)
    return () => window.clearTimeout(id)
  }, [open])

  useEffect(() => {
    if (!open || rows) return
    let alive = true
    loadSearchIndex().then((r) => alive && setRows(r))
    return () => {
      alive = false
    }
  }, [open, rows])

  useEffect(() => setSel(0), [q])

  const go = (i: number) => {
    const hit = hits[i]
    if (!hit) return
    onClose()
    navigate(hit.href, { state: { target: hit.target } })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSel((v) => Math.min(v + 1, hits.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSel((v) => Math.max(v - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      go(sel)
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  if (!open) return null

  return (
    <div className="scrim open" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-label={t('search', lang)}>
        <div className="p-input">
          <span className="p-icon" aria-hidden>
            ⌕
          </span>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={t('searchPlaceholder', lang)}
            autoComplete="off"
          />
          <kbd>ESC</kbd>
        </div>
        <div className="p-body">
          {!rows && <div className="empty">{t('loadingIndex', lang)}</div>}
          {rows && q && !hits.length && <div className="empty">{t('noResults', lang)}</div>}
          {hits.map((h, i) => (
            <button
              key={h.key}
              className={`result ${i === sel ? 'sel' : ''}`}
              onMouseEnter={() => setSel(i)}
              onClick={() => go(i)}
            >
              <div className="rt">{h.title}</div>
              <div className="rs" dangerouslySetInnerHTML={{ __html: h.snippet }} />
            </button>
          ))}
          {rows && !q && <div className="empty">{t('searchPlaceholder', lang)}</div>}
        </div>
        <div className="p-foot">
          <span>
            <b>↑↓</b>
            {t('select', lang)}
          </span>
          <span>
            <b>↵</b>
            {t('open', lang)}
          </span>
          <span>
            <b>ESC</b>
            {t('close', lang)}
          </span>
        </div>
      </div>
    </div>
  )
}
