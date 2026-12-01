import { installPwa, updatePwa, usePwa } from '../lib/pwa'
import { usePrefs } from '../lib/prefs'

export default function PwaPanel() {
  const { lang } = usePrefs()
  const pwa = usePwa()
  const zh = lang === 'zh'
  const message = {
    preparing: zh ? '正在準備離線閱讀…請保持連線。' : 'Preparing offline reading…keep this page online.',
    ready: zh ? '已可離線閱讀全部章節與搜尋。' : 'All chapters and search are ready offline.',
    error: zh ? '離線準備失敗，請連線後重新載入。' : 'Offline setup failed. Reconnect and reload.',
    unsupported: zh ? '請使用支援 PWA 的瀏覽器開啟此網站。' : 'Open this site in a browser that supports PWAs.',
  }[pwa.offline]
  return (
    <details className="pwa-panel">
      <summary>{zh ? '安裝與離線閱讀' : 'Install & offline reading'}</summary>
      <p role="status">{message}</p>
      {!pwa.online && <p>{zh ? '目前未連線' : 'You are offline'}</p>}
      {pwa.installed ? <p>{zh ? '已安裝' : 'Installed'}</p> : pwa.installPrompt ? (
        <button className="btn" onClick={() => void installPwa()}>{zh ? '安裝 CJB' : 'Install CJB'}</button>
      ) : (
        <p>{zh
          ? 'iPhone / iPad：在 Safari 分享選單選擇「加入主畫面」。Chrome / Edge：使用瀏覽器選單中的安裝選項。'
          : 'iPhone / iPad: in Safari, use Share → Add to Home Screen. Chrome / Edge: use Install in the browser menu.'}</p>
      )}
      {pwa.offline === 'error' && <button className="btn ghost" onClick={() => window.location.reload()}>
        {zh ? '重新載入' : 'Reload'}
      </button>}
    </details>
  )
}

export function PwaUpdateNotice() {
  const { lang } = usePrefs()
  const { updateReady } = usePwa()
  if (!updateReady) return null
  return (
    <aside className="pwa-update" aria-label={lang === 'zh' ? '網站更新' : 'App update'}>
      <span>{lang === 'zh' ? '有新版本；請先儲存筆記，再重新載入。' : 'Update available. Save your notes before reloading.'}</span>
      <button className="btn" onClick={() => void updatePwa()}>{lang === 'zh' ? '更新並重新載入' : 'Update & reload'}</button>
    </aside>
  )
}
