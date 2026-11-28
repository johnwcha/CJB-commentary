import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { search } from '../lib/search'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'

type Props = { open: boolean; onClose: () => void; lang: Lang }

export default function SearchPalette({ open, onClose, lang }: Props) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const hits = useMemo(() => search(q), [q])

  useEffect(() => {
    if (!open) return
    setQ('')
    setSel(0)
    const id = window.setTimeout(() => inputRef.current?.focus(), 30)
    return () => window.clearTimeout(id)
  }, [open])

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
          {q && !hits.length && <div className="empty">{t('noResults', lang)}</div>}
          {hits.map((h, i) => (
            <button
              key={h.key}
              className={`result ${i === sel ? 'sel' : ''}`}
              onMouseEnter={() => setSel(i)}
              onClick={() => go(i)}
            >
              <div className="rt">
                {lang === 'zh' ? h.bookZh : h.bookEn} {h.chapter}:{h.v}
                {h.label ? ` · ${h.label}` : ''}
              </div>
              <div className="rs" dangerouslySetInnerHTML={{ __html: h.snippet }} />
            </button>
          ))}
          {!q && <div className="empty">{t('searchPlaceholder', lang)}</div>}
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
