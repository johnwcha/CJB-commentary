import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadSearchIndex, search, type SearchHit, type SearchRow } from '../lib/search'
import { bookById } from '../lib/content'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'
import { usePrefs } from '../lib/prefs'

type Props = { open: boolean; onClose: () => void; lang: Lang }

export default function SearchPalette({ open, onClose, lang }: Props) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [rows, setRows] = useState<SearchRow[] | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { display } = usePrefs()

  const hits = useMemo(() => (rows ? search(rows, q, display) : []), [rows, q, display])

  const grouped = useMemo(() => {
    const out: { group: string; exact: boolean; items: { hit: SearchHit; index: number }[] }[] = []
    hits.forEach((hit, index) => {
      const id = hit.href.startsWith('/read/') ? hit.href.split('/')[2] : ''
      const book = id ? bookById(id) : undefined
      const group = book ? (lang === 'zh' ? book.zh : book.en) : t('glossary', lang)
      let last = out[out.length - 1]
      if (!last || last.group !== group || last.exact !== hit.exact) {
        last = { group, exact: hit.exact, items: [] }
        out.push(last)
      }
      last.items.push({ hit, index })
    })
    return out
  }, [hits, lang])
  const hasExact = hits.some((h) => h.exact)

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

  const displayTitle = (h: SearchHit) => {
    if (h.href.startsWith('/read/')) {
      const b = bookById(h.href.split('/')[2])
      if (b) return `${lang === 'zh' ? b.zh : b.en} ${h.title.slice(b.zh.length).trim()}`
    }
    if (h.href === '/glossary') {
      return `${t('glossary', lang)} · ${h.title.replace(/^術語表\s*·\s*/, '')}`
    }
    return h.title
  }

  const go = (i: number) => {
    const hit = hits[i]
    if (!hit) return
    onClose()
    navigate(hit.href, { state: { target: hit.target } })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSel((v) => Math.max(0, Math.min(v + 1, hits.length - 1)))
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
      <div className="palette" role="dialog" aria-modal="true" aria-label={t('search', lang)}>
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
            aria-label={t('searchPlaceholder', lang)}
            autoComplete="off"
          />
          <kbd>ESC</kbd>
        </div>
        <div className="p-body">
          {!rows && <div className="empty">{t('loadingIndex', lang)}</div>}
          {rows && q && !hits.length && <div className="empty">{t('noResults', lang)}</div>}
          {grouped.map((g, groupIndex) => (
            <div key={`${g.exact}-${groupIndex}`}>
              {(groupIndex === 0 || g.exact !== grouped[groupIndex - 1].exact) && hasExact && (
                <h2 className="search-match-heading">{g.exact
                  ? (lang === 'zh' ? '精確經節' : 'Exact passage')
                  : (lang === 'zh' ? '相關結果' : 'Related results')}</h2>
              )}
              <div className="p-group">{g.group}</div>
              {g.items.map(({ hit: h, index: i }) => (
                <button
                  key={h.key}
                  className={`result ${i === sel ? 'sel' : ''}`}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => go(i)}
                >
                  <div className="rt">{displayTitle(h)}</div>
                  <div className="rs" dangerouslySetInnerHTML={{ __html: h.snippet }} />
                </button>
              ))}
            </div>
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
