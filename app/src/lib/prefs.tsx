import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type Lang = 'zh' | 'en'
export type Theme = 'light' | 'dark'
export type Display = 'zh' | 'en' | 'both'
export type Layout = 'stack' | 'columns'

type Prefs = {
  lang: Lang
  theme: Theme
  size: number
  display: Display
  layout: Layout
  setLang: (l: Lang) => void
  toggleTheme: () => void
  bumpSize: (d: number) => void
  setDisplay: (d: Display) => void
  setLayout: (l: Layout) => void
}

const PrefsContext = createContext<Prefs | null>(null)

const read = (k: string, fallback: string) => {
  try {
    return localStorage.getItem(k) || fallback
  } catch {
    return fallback
  }
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (read('cjb.lang', 'zh') === 'en' ? 'en' : 'zh'))
  const [theme, setTheme] = useState<Theme>(() => (read('cjb.theme', 'light') === 'dark' ? 'dark' : 'light'))
  const [size, setSize] = useState<number>(() => Number(read('cjb.size', '1')) || 1)
  const [display, setDisplayState] = useState<Display>(() => {
    const v = read('cjb.display', 'zh')
    return v === 'en' || v === 'both' ? v : 'zh'
  })
  const [layout, setLayoutState] = useState<Layout>(() => (read('cjb.layout', 'stack') === 'columns' ? 'columns' : 'stack'))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('cjb.theme', theme)
    } catch {}
  }, [theme])

  useEffect(() => {
    document.body.dataset.lang = lang
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en'
    try {
      localStorage.setItem('cjb.lang', lang)
    } catch {}
  }, [lang])

  useEffect(() => {
    document.documentElement.style.setProperty('--reader', `${size}rem`)
    try {
      localStorage.setItem('cjb.size', String(size))
    } catch {}
  }, [size])

  useEffect(() => {
    try {
      localStorage.setItem('cjb.display', display)
    } catch {}
  }, [display])

  useEffect(() => {
    try {
      localStorage.setItem('cjb.layout', layout)
    } catch {}
  }, [layout])

  const setLang = useCallback((l: Lang) => setLangState(l), [])
  const setDisplay = useCallback((d: Display) => {
    setDisplayState(d)
    if (d !== 'both') setLangState(d)
  }, [])
  const setLayout = useCallback((l: Layout) => setLayoutState(l), [])
  const toggleTheme = useCallback(() => setTheme((v) => (v === 'dark' ? 'light' : 'dark')), [])
  const bumpSize = useCallback(
    (d: number) => setSize((v) => Math.min(1.25, Math.max(0.85, Math.round((v + d * 0.05) * 100) / 100))),
    [],
  )

  const value = useMemo(
    () => ({ lang, theme, size, display, layout, setLang, toggleTheme, bumpSize, setDisplay, setLayout }),
    [lang, theme, size, display, layout, setLang, toggleTheme, bumpSize, setDisplay, setLayout],
  )

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
}

export function usePrefs() {
  const ctx = useContext(PrefsContext)
  if (!ctx) throw new Error('usePrefs must be used inside PrefsProvider')
  return ctx
}
