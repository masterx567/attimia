import { useEffect } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { CookiePage } from './pages/CookiePage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import { PrivacyPage } from './pages/PrivacyPage.jsx'
import { TechniquePage } from './pages/TechniquePage.jsx'
import { TechniquesPage } from './pages/TechniquesPage.jsx'
import { TimerPage } from './pages/TimerPage.jsx'

export function App() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  // Reset dello scroll a ogni nuova navigazione: il router non lo gestisce in automatico
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
  }, [pathname, navigationType])

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<TimerPage />} />
        <Route path="/tecniche" element={<TechniquesPage />} />
        <Route path="/tecniche/:id" element={<TechniquePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/cookie" element={<CookiePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  )
}
