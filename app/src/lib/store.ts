import { useSyncExternalStore } from 'react'

export type Note = { id: string; bookId: string; chapter: number; v: number; text: string; at: number }
export type Bookmark = { bookId: string; chapter: number; at: number }
export type Last = { bookId: string; chapter: number }

export type Store = {
  notes: Note[]
  bookmarks: Bookmark[]
  last: Last | null
}

const KEY = 'cjb.data.v1'
const LEGACY_LAST = 'cjb.last'

const uid = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

function sanitizeNote(x: unknown): Note | null {
  if (!x || typeof x !== 'object') return null
  const n = x as Partial<Note>
  if (typeof n.bookId !== 'string' || typeof n.chapter !== 'number' || typeof n.v !== 'number') return null
  if (typeof n.text !== 'string' || !n.text.trim()) return null
  return {
    id: typeof n.id === 'string' && n.id ? n.id : uid(),
    bookId: n.bookId,
    chapter: n.chapter,
    v: n.v,
    text: n.text,
    at: typeof n.at === 'number' ? n.at : Date.now(),
  }
}

function sanitizeBookmark(x: unknown): Bookmark | null {
  if (!x || typeof x !== 'object') return null
  const b = x as Partial<Bookmark>
  if (typeof b.bookId !== 'string' || typeof b.chapter !== 'number') return null
  return { bookId: b.bookId, chapter: b.chapter, at: typeof b.at === 'number' ? b.at : Date.now() }
}

function load(): Store {
  const empty: Store = { notes: [], bookmarks: [], last: null }
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const p = JSON.parse(raw) as Partial<Store>
      return {
        notes: Array.isArray(p.notes) ? p.notes.map(sanitizeNote).filter(Boolean) as Note[] : [],
        bookmarks: Array.isArray(p.bookmarks) ? p.bookmarks.map(sanitizeBookmark).filter(Boolean) as Bookmark[] : [],
        last:
          p.last && typeof p.last.bookId === 'string' && typeof p.last.chapter === 'number'
            ? { bookId: p.last.bookId, chapter: p.last.chapter }
            : null,
      }
    }
    const legacy = localStorage.getItem(LEGACY_LAST)
    if (legacy && legacy.includes('/')) {
      const [bookId, chapter] = legacy.split('/')
      const n = Number(chapter)
      if (bookId && Number.isFinite(n)) return { ...empty, last: { bookId, chapter: n } }
    }
  } catch {}
  return empty
}

let state: Store = load()
const listeners = new Set<() => void>()

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {}
}

function set(next: Store) {
  state = next
  persist()
  listeners.forEach((l) => l())
}

export function subscribe(l: () => void) {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export const getSnapshot = () => state

export function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

export function addNote(bookId: string, chapter: number, v: number, text: string): Note {
  const note: Note = { id: uid(), bookId, chapter, v, text: text.trim(), at: Date.now() }
  set({ ...state, notes: [note, ...state.notes] })
  return note
}

export function updateNote(id: string, text: string) {
  set({
    ...state,
    notes: state.notes.map((n) => (n.id === id ? { ...n, text: text.trim(), at: Date.now() } : n)),
  })
}

export function deleteNote(id: string) {
  set({ ...state, notes: state.notes.filter((n) => n.id !== id) })
}

export function notesFor(store: Store, bookId: string, chapter: number) {
  return store.notes
    .filter((n) => n.bookId === bookId && n.chapter === chapter)
    .sort((a, b) => a.v - b.v || a.at - b.at)
}

export function noteCounts(store: Store, bookId: string, chapter: number) {
  const counts: Record<number, number> = {}
  for (const n of store.notes) {
    if (n.bookId === bookId && n.chapter === chapter) counts[n.v] = (counts[n.v] || 0) + 1
  }
  return counts
}

export function toggleBookmark(bookId: string, chapter: number) {
  const exists = state.bookmarks.some((b) => b.bookId === bookId && b.chapter === chapter)
  set({
    ...state,
    bookmarks: exists
      ? state.bookmarks.filter((b) => !(b.bookId === bookId && b.chapter === chapter))
      : [{ bookId, chapter, at: Date.now() }, ...state.bookmarks],
  })
  return !exists
}

export function isBookmarked(store: Store, bookId: string, chapter: number) {
  return store.bookmarks.some((b) => b.bookId === bookId && b.chapter === chapter)
}

export function setLast(bookId: string, chapter: number) {
  if (state.last?.bookId === bookId && state.last.chapter === chapter) return
  set({ ...state, last: { bookId, chapter } })
}

export function getLast(): Last | null {
  return state.last
}

export type ExportFile = {
  app: 'cjb-commentary'
  version: 1
  exportedAt: string
  notes: Note[]
  bookmarks: Bookmark[]
  last: Last | null
}

export function exportData(): string {
  const file: ExportFile = {
    app: 'cjb-commentary',
    version: 1,
    exportedAt: new Date().toISOString(),
    notes: state.notes,
    bookmarks: state.bookmarks,
    last: state.last,
  }
  return JSON.stringify(file, null, 2)
}

export function importData(raw: string): { notes: number; bookmarks: number } {
  const p = JSON.parse(raw) as Partial<ExportFile>
  const incomingNotes = (Array.isArray(p.notes) ? p.notes : []).map(sanitizeNote).filter(Boolean) as Note[]
  const incomingMarks = (Array.isArray(p.bookmarks) ? p.bookmarks : [])
    .map(sanitizeBookmark)
    .filter(Boolean) as Bookmark[]

  const byId = new Map(state.notes.map((n) => [n.id, n]))
  let addedNotes = 0
  for (const n of incomingNotes) {
    if (!byId.has(n.id)) addedNotes++
    byId.set(n.id, n)
  }
  const markKey = (b: Bookmark) => `${b.bookId}/${b.chapter}`
  const byMark = new Map(state.bookmarks.map((b) => [markKey(b), b]))
  let addedMarks = 0
  for (const b of incomingMarks) {
    if (!byMark.has(markKey(b))) addedMarks++
    byMark.set(markKey(b), b)
  }

  set({
    notes: [...byId.values()].sort((a, b) => b.at - a.at),
    bookmarks: [...byMark.values()].sort((a, b) => b.at - a.at),
    last: state.last || p.last || null,
  })
  return { notes: addedNotes, bookmarks: addedMarks }
}
