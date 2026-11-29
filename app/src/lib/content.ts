import catalogData from '../generated/catalog.json'

export type Section = { v: number; label: string; html: string; text: string; enHtml: string; enText: string }

export type ChapterMeta = {
  n: number
  sourceUrl: string
  crawled: string
  chars: number
  enChars: number
  sectionCount: number
}

export type ChapterData = Omit<ChapterMeta, 'sectionCount'> & { sections: Section[] }

export type BookMeta = {
  id: string
  zh: string
  en: string
  abbr: string
  group: string
  order: number
  chapterCount: number
  translated: boolean
  chapters: ChapterMeta[]
}

export type BookData = { id: string; chapters: ChapterData[] }

export type Catalog = {
  generatedAt: string
  stats: { translated: number; total: number }
  books: BookMeta[]
}

export const catalog = catalogData as unknown as Catalog
export const content = catalog

export const bookById = (id: string) => catalog.books.find((b) => b.id === id)

export const flatChapters = catalog.books.flatMap((b) =>
  b.chapters.map((c) => ({ bookId: b.id, chapter: c.n, abbr: b.abbr, zh: b.zh, en: b.en })),
)

const bookModules = import.meta.glob<{ default: BookData }>('../generated/books/*.json')

export async function loadBook(id: string): Promise<BookData | undefined> {
  const loader = bookModules[`../generated/books/${id}.json`]
  if (!loader) return undefined
  return (await loader()).default
}

export const chapterMetaOf = (book: BookMeta, n: number) => book.chapters.find((c) => c.n === n)

export const groups = [
  { id: 'gospels', zh: '福音書', en: 'Gospels' },
  { id: 'history', zh: '歷史書', en: 'History' },
  { id: 'pauline', zh: '保羅書信', en: 'Pauline Letters' },
  { id: 'general', zh: '一般書信', en: 'General Letters' },
  { id: 'apocalyptic', zh: '啟示文學', en: 'Apocalyptic' },
] as const

export const bookName = (b: BookMeta, lang: 'zh' | 'en') => (lang === 'zh' ? b.zh : b.en)
