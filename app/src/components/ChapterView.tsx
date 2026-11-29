import { useState } from 'react'
import type { BookMeta, ChapterData, Section } from '../lib/content'
import { t } from '../lib/i18n'
import type { Display, Lang, Layout } from '../lib/prefs'

type Props = {
  book: BookMeta
  chapter: ChapterData
  sections: Section[]
  lang: Lang
  display: Display
  layout: Layout
  noteCounts: Record<number, number>
}

export default function ChapterView({ book, chapter, sections, lang, display, layout, noteCounts }: Props) {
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

  const columns = display === 'both' && layout === 'columns'
  const chars = display === 'en' ? chapter.enChars : chapter.chars

  return (
    <article className={`sheet ${columns ? 'wide' : ''}`}>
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
          {sections.length} {t('notes', lang)}
        </span>
        <span>
          {chars.toLocaleString()} {t('chars', lang)}
        </span>
        <a href="#/glossary">{t('glossary', lang)}</a>
        <button className="meta-btn" onClick={copy}>
          {copied ? (lang === 'zh' ? '已複製' : 'Copied') : lang === 'zh' ? '引用' : 'Cite'}
        </button>
        <button className="meta-btn" onClick={() => window.print()}>
          {lang === 'zh' ? '列印' : 'Print'}
        </button>
      </div>

      {columns && (
        <div className="col-heads">
          <span>{t('chinese', lang)}</span>
          <span>English</span>
        </div>
      )}

      {sections.map((s) => {
        const zh = display !== 'en' && s.html ? s.html : ''
        const en = display !== 'zh' && s.enHtml ? s.enHtml : ''
        if (!zh && !en) return null
        return (
          <section className="section" id={`v-${s.v}`} key={s.v}>
            <div className="section-head">
              <span className="vref">
                {chapter.n}:{s.v}
              </span>
              {noteCounts[s.v] ? (
                <span
                  className="note-badge"
                  title={lang === 'zh' ? `${noteCounts[s.v]} 則筆記` : `${noteCounts[s.v]} notes`}
                >
                  ✎ {noteCounts[s.v]}
                </span>
              ) : null}
            </div>

            {columns ? (
              <div className={`pair ${zh && en ? '' : 'single'}`}>
                {zh && <div className="col prose zh-col" dangerouslySetInnerHTML={{ __html: zh }} />}
                {en && (
                  <div
                    className="col prose en-col"
                    lang="en"
                    dangerouslySetInnerHTML={{ __html: en }}
                  />
                )}
              </div>
            ) : (
              <>
                {zh && <div className="prose" dangerouslySetInnerHTML={{ __html: zh }} />}
                {en && (
                  <div
                    className={`prose en-col ${display === 'both' ? 'stacked' : 'en-only'}`}
                    lang="en"
                    dangerouslySetInnerHTML={{ __html: en }}
                  />
                )}
              </>
            )}
          </section>
        )
      })}

      <div className="divider" />
      <p className="attrib">{t('attribution', lang)}</p>
    </article>
  )
}