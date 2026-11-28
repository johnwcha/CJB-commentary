import data from '../generated/content.json'

export type Section = { v: number; label: string; html: string; text: string }
export type Chapter = {
  n: number
  file: string
  sourceUrl: string
  crawled: string
  sections: Section[]
  chars: number
}
export type Book = {
  id: string
  zh: string
  en: string
  abbr: string
  group: string
  order: number
  chapterCount: number
  translated: boolean
  chapters: Chapter[]
}

export type Content = {
  generatedAt: string
  glossaryHtml: string
  stats: { translated: number; total: number }
  books: Book[]
}

export const content = data as unknown as Content

export const bookById = (id: string) => content.books.find((b) => b.id === id)

export const chapterOf = (book: Book, n: number) => book.chapters.find((c) => c.n === n)

export const groups = [
  { id: 'gospels', zh: '福音書', en: 'Gospels' },
  { id: 'history', zh: '歷史書', en: 'History' },
  { id: 'pauline', zh: '保羅書信', en: 'Pauline Letters' },
  { id: 'general', zh: '一般書信', en: 'General Letters' },
  { id: 'apocalyptic', zh: '啟示文學', en: 'Apocalyptic' },
] as const

export const bookName = (b: Book, lang: 'zh' | 'en') => (lang === 'zh' ? b.zh : b.en)
