import type { BookMeta, ChapterData } from '../lib/content'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'

type Props = { book: BookMeta; chapter: ChapterData; lang: Lang; noteCounts: Record<number, number> }

export default function ChapterView({ book, chapter, lang, noteCounts }: Props) {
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
