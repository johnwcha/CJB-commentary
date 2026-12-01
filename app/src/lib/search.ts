import catalog from '../generated/catalog.json'

export type SearchRow = [href: string, target: string, title: string, zh: string, en: string]

export type SearchHit = {
  key: string
  href: string
  target: string
  title: string
  snippet: string
  score: number
  exact: boolean
}

let cache: SearchRow[] | null = null

export async function loadSearchIndex(): Promise<SearchRow[]> {
  if (!cache) {
    const mod = await import('../generated/search.json')
    cache = mod.default as unknown as SearchRow[]
  }
  return cache
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const rxEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function highlight(text: string, terms: string[]) {
  if (!terms.length) return esc(text)
  return esc(text).replace(new RegExp(terms.map(rxEsc).join('|'), 'gi'), (m) => `<mark>${m}</mark>`)
}

function snippet(text: string, terms: string[]) {
  const lower = text.toLowerCase()
  let at = -1
  for (const t of terms) {
    const i = lower.indexOf(t)
    if (i >= 0 && (at < 0 || i < at)) at = i
  }
  if (at < 0) return highlight(text.slice(0, 100) + (text.length > 100 ? '…' : ''), terms)
  const start = Math.max(0, at - 36)
  const end = Math.min(text.length, at + 80)
  const raw = (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '')
  return highlight(raw, terms)
}

export function search(rows: SearchRow[], raw: string, display: 'zh' | 'en' | 'both' = 'zh'): SearchHit[] {
  const terms = raw.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  const ref = raw.trim().match(/^(.+?)\s*(\d+)\s*[:：]\s*(\d+)([a-z]?)$/i)
  const normalize = (s: string) => s.toLowerCase().replace(/[\s.]/g, '')
  const refBook = ref && catalog.books.find((b) =>
    [b.zh, b.en, b.abbr, b.id].some((alias) => normalize(alias) === normalize(ref[1])),
  )
  const hits: SearchHit[] = []
  for (const [href, target, title, zh, en] of rows) {
    const hay = (title + ' ' + zh + ' ' + en).toLowerCase()
    const exact = Boolean(ref && refBook && href === `/read/${refBook.id}/${Number(ref[2])}` &&
      target.toLowerCase() === `v-${Number(ref[3])}${ref[4].toLowerCase()}`)
    if (!exact && !terms.every((t) => hay.includes(t))) continue
    let score = exact ? 100 : 1
    const titleLower = title.toLowerCase()
    for (const t of terms) {
      if (titleLower.includes(t)) score += 2
    }
    const text = display === 'en' ? en || zh : zh || en
    hits.push({
      key: `${href}#${target}`,
      href,
      target,
      title,
      snippet: snippet(text, terms),
      score,
      exact,
    })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 40)
}
