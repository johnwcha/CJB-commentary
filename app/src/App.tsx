import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import ReaderPage from './pages/ReaderPage'
import GlossaryPage from './pages/GlossaryPage'
import { PrefsProvider } from './lib/prefs'

export default function App() {
  return (
    <PrefsProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/read/titus/1" replace />} />
          <Route path="/read/:bookId/:chapter" element={<ReaderPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </PrefsProvider>
  )
}
