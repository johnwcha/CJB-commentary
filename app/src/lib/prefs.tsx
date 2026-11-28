import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type Lang = 'zh' | 'en'
export type Theme = 'light' | 'dark'

type Prefs = {
  lang: Lang
  theme: Theme
  size: number
  setLang: (l: Lang) => void
  toggleTheme: () => void
  bumpSize: (d: number) => void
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

  const setLang = useCallback((l: Lang) => setLangState(l), [])
  const toggleTheme = useCallback(() => setTheme((v) => (v === 'dark' ? 'light' : 'dark')), [])
  const bumpSize = useCallback(
    (d: number) => setSize((v) => Math.min(1.25, Math.max(0.85, Math.round((v + d * 0.05) * 100) / 100))),
    [],
  )

  const value = useMemo(
    () => ({ lang, theme, size, setLang, toggleTheme, bumpSize }),
    [lang, theme, size, setLang, toggleTheme, bumpSize],
  )

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
}

export function usePrefs() {
  const ctx = useContext(PrefsContext)
  if (!ctx) throw new Error('usePrefs must be used inside PrefsProvider')
  return ctx
}
