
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

import { usePreferences } from './context/PreferencesContext'

import { isLocale } from './constants/locales'

import useScrollManager from './hooks/useScrollManager'
import usePageTitle from './hooks/usePageTitle'

import Navbar from './components/layout/Navbar/Navbar'
import Footer from './components/layout/Footer/Footer'

import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'

import './App.css'

/* =========================
   Application Layout
========================= */

function AppLayout(): React.JSX.Element {
  // Read and validate the locale specified in the current URL.
  const { locale } = useParams<{ locale: string }>()

  const { preferences, updatePreference } = usePreferences()

  const isValidLocale = isLocale(locale)

  // Manage scrolling and update document titles based on the current route.
  useScrollManager()
  usePageTitle()

  // Synchronize the active translation language and saved locale preference.
  useLayoutEffect(() => {
    if (!isValidLocale) return

    // Change the active i18next language when it differs from the URL.
    if (i18n.resolvedLanguage !== locale) {
      void i18n.changeLanguage(locale)
    }

    // Keep the saved preference consistent with the URL locale.
    if (preferences.locale !== locale) {
      updatePreference('locale', locale)
    }
  }, [
    locale,
    isValidLocale,
    preferences.locale,
    updatePreference,
  ])

  // Redirect unsupported locale values to the default language.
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
   Root Redirect
========================= */

function RootRedirect(): React.JSX.Element {
  const { preferences } = usePreferences()

  // Redirect to the user's saved language.
  return (
    <Navigate
      to={`/${preferences.locale}`}
      replace
    />
  )
}

/* =========================
   Application Routes
========================= */

function App(): React.JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect the root URL to the saved language. */}
        <Route
          path="/"
          element={<RootRedirect />}
        />

        <Route path="/:locale" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* Redirect unknown routes to the default language home page. */}
        <Route
          path="*"
          element={<Navigate to="/en" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
