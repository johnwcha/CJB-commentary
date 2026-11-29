import type { ChapterData, Section } from '../lib/content'
import NotesPanel from './NotesPanel'
import { content } from '../lib/content'
import { t } from '../lib/i18n'
import type { Lang } from '../lib/prefs'

type Props = {
  bookId: string
  chapter: ChapterData
  sections: Section[]
  lang: Lang
  activeV: number
  onJump: (v: number) => void
}

export default function Rail({ bookId, chapter, sections, lang, activeV, onJump }: Props) {
  const pct = Math.round((content.stats.translated / content.stats.total) * 100)
  return (
    <aside className="rail">
      <div className="rail-block">
        <h2>{t('onThisPage', lang)}</h2>
        <ul className="toc">
          {sections.map((s) => (
            <li key={s.v}>
              <button
                className={s.v === activeV ? 'on' : ''}
                aria-current={s.v === activeV ? 'location' : undefined}
                onClick={() => onJump(s.v)}
              >
                <span>{chapter.n}:{s.v}</span>
                <span className="toc-label">{s.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <NotesPanel
        bookId={bookId}
        chapter={chapter.n}
        sections={sections}
        lang={lang}
        activeV={activeV}
        onJump={onJump}
      />

      <div className="rail-block">
        <h2>{t('progress', lang)}</h2>
        <div className="progress">
          <i style={{ width: `${pct}%` }} />
        </div>
        <div className="stat">
          <span>
            {content.stats.translated} / {content.stats.total}
          </span>
          <span>{pct}%</span>
        </div>
        <p className="hint">
          {t('next', lang)}
          {lang === 'zh' ? '：' : ': '}
          {lang === 'zh' ? '腓利門書' : 'Philemon'}
        </p>
      </div>
    </aside>
  )
}
