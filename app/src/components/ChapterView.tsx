import { useState } from 'react'
import type { BookMeta, ChapterData } from '../lib/content'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'

type Props = { book: BookMeta; chapter: ChapterData; lang: Lang; noteCounts: Record<number, number> }

export default function ChapterView({ book, chapter, lang, noteCounts }: Props) {
  const [copied, setCopied] = useState(false)

  const citation = () => {
    const url = `${location.origin}${location.pathname}#/read/${book.id}/${chapter.n}`
    return lang === 'zh'
      ? `${book.zh} ${chapter.n}，David H. Stern, Jewish New Testament Commentary（JNT）繁體中文譯本，${url}`
      : `${book.en} ${chapter.n}, David H. Stern, Jewish New Testament Commentary (JNT), Chinese translation, ${url}`
  }

  const copy = async () => {
    const text = citation()
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <article className="sheet">
      <div className="kicker">
        {lang === 'zh' ? `${book.zh} · 第 ${book.order} 卷` : `${book.en} · Book ${book.order}`}
      </div>
      <h1 className="title">
        {lang === 'zh' ? `${book.zh} · 第 ${chapter.n} 章` : `${book.en} · Chapter ${chapter.n}`}
      </h1>
      <div className="meta">
        <a href={chapter.sourceUrl} target="_blank" rel="noreferrer">
          {chapter.sourceUrl.replace(/^https?:\/\//, '')}
        </a>
        <span>
          {chapter.sections.length} {t('notes', lang)}
        </span>
        <span>
          {chapter.chars.toLocaleString()} {t('chars', lang)}
        </span>
        <a href="#/glossary">{t('glossary', lang)}</a>
        <button className="meta-btn" onClick={copy}>
          {copied ? (lang === 'zh' ? '已複製' : 'Copied') : lang === 'zh' ? '引用' : 'Cite'}
        </button>
        <button className="meta-btn" onClick={() => window.print()}>
          {lang === 'zh' ? '列印' : 'Print'}
        </button>
      </div>

      {chapter.sections.map((s) => (
        <section className="section" id={`v-${s.v}`} key={s.v}>
          <div className="section-head">
            <span className="vref">
              {chapter.n}:{s.v}
            </span>
            {noteCounts[s.v] ? (
              <span className="note-badge" title={lang === 'zh' ? `${noteCounts[s.v]} 則筆記` : `${noteCounts[s.v]} notes`}>
                ✎ {noteCounts[s.v]}
              </span>
            ) : null}
          </div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} />
        </section>
      ))}

      <div className="divider" />
      <p className="attrib">{t('attribution', lang)}</p>
    </article>
  )
}
