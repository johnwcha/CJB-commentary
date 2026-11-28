import { content } from './content'

export type SearchHit = {
  key: string
  href: string
  target?: string
  bookId: string
  bookZh: string
  bookEn: string
  chapter?: number
  v: number
  label: string
  snippet: string
  score: number
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function snippet(text: string, q: string) {
  const i = text.toLowerCase().indexOf(q)
  if (i < 0) return esc(text.slice(0, 96)) + (text.length > 96 ? '…' : '')
  const start = Math.max(0, i - 36)
  const end = Math.min(text.length, i + q.length + 60)
  const raw = (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '')
  return esc(raw).replace(
    new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'),
    (m) => `<mark>${m}</mark>`,
  )
}

type IndexEntry = Omit<SearchHit, 'snippet' | 'score' | 'text'> & { text: string }

function buildIndex(): IndexEntry[] {
  const index: IndexEntry[] = []
  for (const book of content.books) {
    for (const chapter of book.chapters) {
      for (const s of chapter.sections) {
        index.push({
          key: `${book.id}-${chapter.n}-${s.v}`,
          href: `/read/${book.id}/${chapter.n}`,
          target: `v-${s.v}`,
          bookId: book.id,
          bookZh: book.zh,
          bookEn: book.en,
          chapter: chapter.n,
          v: s.v,
          label: s.label,
          text: s.text,
        })
      }
    }
  }
  return index
}

const INDEX = buildIndex()

export function search(raw: string): SearchHit[] {
  const q = raw.trim().toLowerCase()
  if (!q) return []
  const hits: SearchHit[] = []
  for (const item of INDEX) {
    const hay = (item.bookZh + item.bookEn + item.label + ' ' + item.text).toLowerCase()
    if (!hay.includes(q)) continue
    let score = 1
    if (item.label.toLowerCase().includes(q)) score += 3
    if (item.bookZh.includes(q) || item.bookEn.toLowerCase().includes(q)) score += 2
    hits.push({ ...item, snippet: snippet(item.text, q), score })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 40)
}
