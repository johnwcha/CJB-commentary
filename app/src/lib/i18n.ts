export const UI = {
  search: { zh: '搜尋全書', en: 'Search' },
  searchPlaceholder: { zh: '搜尋註釋、術語、經節…', en: 'Search notes, terms, verses…' },
  noResults: { zh: '沒有相符的結果', en: 'No matching results' },
  display: { zh: '顯示內容', en: 'Content' },
  chinese: { zh: '中文', en: 'Chinese' },
  english: { zh: 'English', en: 'English' },
  bothLangs: { zh: '中英', en: 'Both' },
  stacked: { zh: '交錯', en: 'Stacked' },
  columns: { zh: '並排', en: 'Columns' },
  loadingIndex: { zh: '正在載入搜尋索引…', en: 'Loading search index…' },
  glossary: { zh: '術語表', en: 'Glossary' },
  onThisPage: { zh: '本章導覽', en: 'On this page' },
  progress: { zh: '翻譯進度', en: 'Progress' },
  next: { zh: '下一卷', en: 'Next' },
  notes: { zh: '段註釋', en: 'notes' },
  chars: { zh: '字', en: 'chars' },
  chapter: { zh: '第 {n} 章', en: 'Chapter {n}' },
  untranslated: { zh: '尚未翻譯', en: 'Not translated yet' },
  notFound: { zh: '找不到這一章', en: 'Chapter not found' },
  back: { zh: '返回', en: 'Back' },
  theme: { zh: '主題', en: 'Theme' },
  language: { zh: '語言', en: 'Language' },
  menu: { zh: '選單', en: 'Menu' },
  source: { zh: '原文', en: 'Source' },
  verse: { zh: '第 {n} 節', en: 'v. {n}' },
  attribution: {
    zh: '譯自 David H. Stern, Jewish New Testament Commentary（JNT）。本譯文供個人研讀使用；權利屬原作者與權利人。',
    en: 'Translated from David H. Stern, Jewish New Testament Commentary (JNT). For personal study; rights remain with the author and rights holders.',
  },
  newTestament: { zh: '新約', en: 'New Testament' },
  translated: { zh: '已翻譯', en: 'Translated' },
  select: { zh: '選擇', en: 'select' },
  open: { zh: '開啟', en: 'open' },
  close: { zh: '關閉', en: 'close' },
  results: { zh: '結果', en: 'results' },
} as const

export type UIKey = keyof typeof UI

export function t(key: UIKey, lang: 'zh' | 'en', vars?: Record<string, string | number>) {
  let s: string = UI[key][lang]
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v))
  return s
}
