import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import ReaderPage from './pages/ReaderPage'
import GlossaryPage from './pages/GlossaryPage'
import { PrefsProvider } from './lib/prefs'
import { bookById } from './lib/content'
import { useStore } from './lib/store'
import { PwaUpdateNotice } from './components/PwaPanel'

function Home() {
  const store = useStore()
  const last = store.last
  const book = last ? bookById(last.bookId) : undefined
  const valid = Boolean(book?.translated && last && book.chapters.some((c) => c.n === last.chapter))
  return <Navigate to={valid && last ? `/read/${last.bookId}/${last.chapter}` : '/read/titus/1'} replace />
}

export default function App() {
  return (
    <PrefsProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/read/:bookId/:chapter" element={<ReaderPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
      <PwaUpdateNotice />
    </PrefsProvider>
  )
}
