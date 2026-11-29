
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useParams,
} from 'react-router-dom'

import { useLayoutEffect } from 'react'

import i18n from './i18n'

import {
  usePreferences,
  type Locale,
} from './context/Preferences'

import useScrollManager from './hooks/useScrollManager'
import usePageTitle from './hooks/usePageTitle'

import Navbar from './components/Navbar/Navbar'

import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'

import Footer from './components/Footer/Footer'

import './App.css'

/* =========================
   Supported Locales
========================= */

const supportedLocales = ['en', 'ar', 'de'] as const

/* =========================
   App Layout
========================= */

function AppLayout(): React.JSX.Element {
  const { locale } = useParams<{ locale: string }>()

  const { preferences, updatePreference } = usePreferences()

  const isValidLocale = supportedLocales.includes(
    locale as Locale
  )

  useScrollManager()
  usePageTitle()

  /* =========================
     Sync URL Locale With App
  ========================= */

  useLayoutEffect(() => {
    if (!isValidLocale || !locale) return

    const currentLocale = locale as Locale
    const root = document.documentElement

    // Sync HTML language and direction
    root.lang = currentLocale
    root.dir = currentLocale === 'ar' ? 'rtl' : 'ltr'
    root.dataset.locale = currentLocale

    // Sync i18next
    if (i18n.resolvedLanguage !== currentLocale) {
      void i18n.changeLanguage(currentLocale)
    }

    // Sync saved preferences
    if (preferences.locale !== currentLocale) {
      updatePreference('locale', currentLocale)
    }
  }, [
    locale,
    isValidLocale,
    preferences.locale,
    updatePreference,
  ])

  if (!isValidLocale) {
    return <Navigate to="/en" replace />
  }

  return (
    <div className="app-layout">
      <Navbar />

      <div className="app-content">
        <Outlet />
      </div>

      <Footer />
    </div>
  )
}

/* =========================
   App
========================= */

function App(): React.JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/:locale" element={<AppLayout />}>
          <Route index element={<Home />} />

          <Route path="about" element={<About />} />

          <Route path="contact" element={<Contact />} />
        </Route>

        {/* Redirect unknown routes to English Home */}
        <Route
          path="*"
          element={<Navigate to="/en" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
