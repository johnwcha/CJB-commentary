import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'

const here = path.dirname(fileURLToPath(import.meta.url))
const zhDir = path.resolve(here, '../../zh')
const enDir = path.resolve(here, '../../clean/stern_session_pages')
const outFile = path.resolve(here, '../src/generated/content.json')

marked.setOptions({ gfm: true, breaks: false })

const BOOKS = [
  { id: 'matthew', zh: '馬太福音', en: 'Matthew', abbr: '太', group: 'gospels', order: 1, chapterCount: 28, first: 3, restStart: 30 },
  { id: 'mark', zh: '馬可福音', en: 'Mark', abbr: '可', group: 'gospels', order: 2, chapterCount: 16, first: 4, restStart: 57 },
  { id: 'luke', zh: '路加福音', en: 'Luke', abbr: '路', group: 'gospels', order: 3, chapterCount: 24, first: 5, restStart: 72 },
  { id: 'john', zh: '約翰福音', en: 'John', abbr: '約', group: 'gospels', order: 4, chapterCount: 21, first: 6, restStart: 95 },
  { id: 'acts', zh: '使徒行傳', en: 'Acts', abbr: '徒', group: 'history', order: 5, chapterCount: 28, first: 7, restStart: 115 },
  { id: 'romans', zh: '羅馬書', en: 'Romans', abbr: '羅', group: 'pauline', order: 6, chapterCount: 16, first: 8, restStart: 142 },
  { id: '1corinthians', zh: '哥林多前書', en: '1 Corinthians', abbr: '林前', group: 'pauline', order: 7, chapterCount: 16, first: 9, restStart: 157 },
  { id: '2corinthians', zh: '哥林多後書', en: '2 Corinthians', abbr: '林後', group: 'pauline', order: 8, chapterCount: 13, first: 10, restStart: 172 },
  { id: 'galatians', zh: '加拉太書', en: 'Galatians', abbr: '加', group: 'pauline', order: 9, chapterCount: 6, first: 11, restStart: 184 },
  { id: 'ephesians', zh: '以弗所書', en: 'Ephesians', abbr: '弗', group: 'pauline', order: 10, chapterCount: 6, first: 12, restStart: 189 },
  { id: 'philippians', zh: '腓立比書', en: 'Philippians', abbr: '腓', group: 'pauline', order: 11, chapterCount: 4, first: 13, restStart: 194 },
  { id: 'colossians', zh: '歌羅西書', en: 'Colossians', abbr: '西', group: 'pauline', order: 12, chapterCount: 4, first: 14, restStart: 197 },
  { id: '1thessalonians', zh: '帖撒羅尼迦前書', en: '1 Thessalonians', abbr: '帖前', group: 'pauline', order: 13, chapterCount: 5, first: 15, restStart: 200 },
  { id: '2thessalonians', zh: '帖撒羅尼迦後書', en: '2 Thessalonians', abbr: '帖後', group: 'pauline', order: 14, chapterCount: 3, first: 16, restStart: 204 },
  { id: '1timothy', zh: '提摩太前書', en: '1 Timothy', abbr: '提前', group: 'pauline', order: 15, chapterCount: 6, first: 17, restStart: 206 },
  { id: '2timothy', zh: '提摩太後書', en: '2 Timothy', abbr: '提後', group: 'pauline', order: 16, chapterCount: 4, first: 18, restStart: 211 },
  { id: 'titus', zh: '提多書', en: 'Titus', abbr: '多', group: 'pauline', order: 17, chapterCount: 3, first: 19, restStart: 214 },
  { id: 'philemon', zh: '腓利門書', en: 'Philemon', abbr: '門', group: 'pauline', order: 18, chapterCount: 1, first: 20 },
  { id: 'hebrews', zh: '希伯來書', en: 'Hebrews', abbr: '來', group: 'general', order: 19, chapterCount: 13, first: 21, restStart: 216 },
  { id: 'james', zh: '雅各書', en: 'James', abbr: '雅', group: 'general', order: 20, chapterCount: 5, first: 22, restStart: 228 },
  { id: '1peter', zh: '彼得前書', en: '1 Peter', abbr: '彼前', group: 'general', order: 21, chapterCount: 5, first: 23, restStart: 232 },
  { id: '2peter', zh: '彼得後書', en: '2 Peter', abbr: '彼後', group: 'general', order: 22, chapterCount: 3, first: 24, restStart: 236 },
  { id: '1john', zh: '約翰一書', en: '1 John', abbr: '約一', group: 'general', order: 23, chapterCount: 5, first: 25, restStart: 238 },
  { id: '2john', zh: '約翰二書', en: '2 John', abbr: '約二', group: 'general', order: 24, chapterCount: 1, first: 26 },
  { id: '3john', zh: '約翰三書', en: '3 John', abbr: '約三', group: 'general', order: 25, chapterCount: 1, first: 27 },
  { id: 'jude', zh: '猶大書', en: 'Jude', abbr: '猶', group: 'general', order: 26, chapterCount: 1, first: 28 },
  { id: 'revelation', zh: '啟示錄', en: 'Revelation', abbr: '啟', group: 'apocalyptic', order: 27, chapterCount: 22, first: 29, restStart: 242 },
]

const files = fs.readdirSync(zhDir).filter((f) => /^\d{3}_.*\.md$/.test(f))
const enFiles = fs.readdirSync(enDir).filter((f) => /^\d{3}_.*\.md$/.test(f))

function findFile(num) {
  const prefix = String(num).padStart(3, '0') + '_'
  return files.find((f) => f.startsWith(prefix))
}

function findEnFile(num) {
  const prefix = String(num).padStart(3, '0') + '_'
  return enFiles.find((f) => f.startsWith(prefix))
}

const EN_FIXES = [
  [/\b1С\b/g, '1C'],
  [/\b2С\b/g, '2C'],
  [/\bthai\b/g, 'that'],
  [/\blhe\b/g, 'the'],
  [/\bnol\b/g, 'not'],
  [/ваше/g, 'same'],
  [/S7i 'khinah/g, "Sh'khinah"],
  [/Taiuikh/g, 'Tanakh'],
]

function parseEnglish(file) {
  if (!file) return new Map()
  const raw = fs.readFileSync(path.join(enDir, file), 'utf8')
  const lines = raw.split(/\r?\n/)
  const sep = lines.findIndex((l) => l.trim() === '---')
  if (sep >= 0) lines.splice(0, sep + 1)
  const body = lines
    .filter((l) => {
      const t = l.trim()
      if (t.startsWith('### ')) return false
      if (/^\*\*chapter \d+\*\*$/.test(t)) return false
      return true
    })
    .join('\n')

  const blocks = []
  let current = null
  for (const line of body.split('\n')) {
    const m = line.match(/^\s*(\d{1,3})\.\s+(.*)$/)
    if (m) {
      const n = Number(m[1])
      const last = blocks.length ? blocks[blocks.length - 1].v : 0
      if (n >= 1 && n <= 200 && n > last) {
        current = { v: n, lines: [m[2]] }
        blocks.push(current)
        continue
      }
    }
    if (current) current.lines.push(line)
  }

  const out = new Map()
  for (const b of blocks) {
    const rest = b.lines.slice(1).join('\n').trim()
    if (!rest) continue
    let md = rest.replace(/\uFEFF/g, '').trim()
    for (const [re, to] of EN_FIXES) md = md.replace(re, to)
    if (md) out.set(b.v, md)
  }
  return out
}

function stripBoilerplate(raw) {
  let s = raw
  const footer = s.search(/^\*譯自 David H\. Stern/m)
  if (footer >= 0) s = s.slice(0, footer)
  const lines = s.split('\n')
  const sep = lines.findIndex((l) => l.trim() === '---')
  if (sep >= 0) lines.splice(0, sep + 1)
  return lines
    .filter((l) => {
      const t = l.trim()
      if (!t) return true
      if (t.startsWith('# ')) return false
      if (t.startsWith('### ')) return false
      if (/^\*\*第 .+ 章\*\*$/.test(t)) return false
      if (t.startsWith('*本檔僅含註釋')) return false
      if (t.startsWith('**術語表：**')) return false
      if (t === '---') return false
      return true
    })
    .join('\n')
    .trim()
}

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&hellip;/g, '…')
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

function plain(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim()
}

function parseChapter(file) {
  const raw = fs.readFileSync(path.join(zhDir, file), 'utf8')
  const sourceUrl = (raw.match(/^\*\*Source URL:\*\*\s*(\S+)/m) || [])[1] || ''
  const crawled = (raw.match(/^\*\*Crawled:\*\*\s*(.+)$/m) || [])[1]?.trim() || ''
  const body = stripBoilerplate(raw).replace(/\(00_glossary\.md\)/g, '(#/glossary)')
  const parts = body.split(/<!--\s*v(\d+)\s*-->/)
  const sections = []
  for (let i = 1; i < parts.length; i += 2) {
    const v = Number(parts[i])
    const md = (parts[i + 1] || '').replace(/\n---\s*$/, '').trim()
    if (!md) continue
    const html = marked.parse(md, { async: false })
    const strong = html.match(/<strong>(.*?)<\/strong>/s)
    const strongText = strong ? plain(strong[1]) : ''
    const label = strongText && strongText.length <= 22 ? strongText : ''
    sections.push({ v, label, html, text: plain(html) })
  }
  const chars = sections.reduce((n, s) => n + s.text.length, 0)
  return { sourceUrl, crawled, sections, chars }
}

const books = BOOKS.map((b) => {
  const chapters = []
  if (b.first) {
    for (let n = 1; n <= b.chapterCount; n++) {
      const num = n === 1 ? b.first : b.restStart + (n - 2)
      const file = findFile(num)
      if (!file) continue
      const parsed = parseChapter(file)
      if (!parsed.sections.length) continue
      const en = parseEnglish(findEnFile(num))
      const merged = new Map()
      for (const sec of parsed.sections) merged.set(sec.v, { ...sec, enHtml: '', enText: '' })
      const zhList = parsed.sections
      for (const [v, md] of [...en.entries()].sort((a, b) => a[0] - b[0])) {
        const html = marked.parse(md, { async: false })
        const text = plain(html)
        let target = null
        for (const sec of zhList) {
          if (sec.v <= v) target = sec
          else break
        }
        if (target && v - target.v <= 3) {
          const cur = merged.get(target.v)
          cur.enHtml = (cur.enHtml ? cur.enHtml + '\n' : '') + html
          cur.enText = (cur.enText ? cur.enText + ' ' : '') + text
        } else {
          const prev = merged.get(v)
          if (prev) {
            prev.enHtml = (prev.enHtml ? prev.enHtml + '\n' : '') + html
            prev.enText = (prev.enText ? prev.enText + ' ' : '') + text
          } else {
            merged.set(v, { v, label: '', html: '', text: '', enHtml: html, enText: text })
          }
        }
      }
      const sections = [...merged.values()].sort((a, b) => a.v - b.v)
      const chars = sections.reduce((n2, sec) => n2 + sec.text.length, 0)
      const enChars = sections.reduce((n2, sec) => n2 + sec.enText.length, 0)
      chapters.push({ n, file, sourceUrl: parsed.sourceUrl, crawled: parsed.crawled, sections, chars, enChars })
    }
  }
  return { ...b, translated: chapters.length > 0, chapters }
})

const glossaryMd = fs
  .readFileSync(path.join(zhDir, '00_glossary.md'), 'utf8')
  .replace(/^# .*\n/, '')
const glossaryHtml = marked.parse(glossaryMd, { async: false })

const mdText = (md) =>
  md
    .replace(/<[^>]+>/g, '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>#-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const glossaryEntries = [...glossaryMd.matchAll(/<a id="([^"]+)"><\/a>\s*\n## ([^\n]+)\n([\s\S]*?)(?=<a id="|$)/g)].map(
  (m) => ({ id: m[1], heading: m[2].trim(), text: mdText(m[3]) }),
)

const totalTranslated = books.reduce((n, b) => n + b.chapters.length, 0)
const totalChapters = books.reduce((n, b) => n + b.chapterCount, 0)
const stats = { translated: totalTranslated, total: totalChapters }

const outDir = path.dirname(outFile)
fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(path.join(outDir, 'books'), { recursive: true })

const catalog = {
  generatedAt: new Date().toISOString(),
  stats,
  books: books.map((b) => {
    const { first, restStart, chapters, ...meta } = b
    return {
      ...meta,
      chapters: chapters.map(({ sections, ...c }) => ({ ...c, sectionCount: sections.filter((x) => x.html).length })),
    }
  }),
}
fs.writeFileSync(path.join(outDir, 'catalog.json'), JSON.stringify(catalog))

for (const b of books) {
  if (!b.translated) continue
  fs.writeFileSync(
    path.join(outDir, 'books', `${b.id}.json`),
    JSON.stringify({ id: b.id, chapters: b.chapters }),
  )
}

const rows = []
for (const b of books) {
  for (const c of b.chapters) {
    for (const s of c.sections) {
      rows.push([`/read/${b.id}/${c.n}`, `v-${s.v}`, `${b.zh} ${c.n}:${s.v}`, s.text, s.enText])
    }
  }
}
for (const g of glossaryEntries) {
  rows.push(['/glossary', g.id, `術語表 · ${g.heading}`, g.text, g.text])
}
fs.writeFileSync(path.join(outDir, 'search.json'), JSON.stringify(rows))
fs.writeFileSync(path.join(outDir, 'glossary.json'), JSON.stringify({ html: glossaryHtml }))

const size = (f) => (fs.statSync(path.join(outDir, f)).size / 1024).toFixed(0)
console.log(
  `content: ${totalTranslated}/${totalChapters} chapters, ${books.filter((b) => b.translated).length} books; catalog ${size('catalog.json')} KB, search ${size('search.json')} KB`,
)
