
import { useLayoutEffect } from 'react'

import {
  Outlet,
  type LoaderFunctionArgs,
  type ClientLoaderFunctionArgs,
  useParams,
} from 'react-router'

import { setLocale } from '../i18n'
import { usePreferences } from '../context/PreferencesContext'
import { isLocale } from '../constants/locales'

import useScrollManager from '../hooks/useScrollManager'

import Navbar from '../components/layout/Navbar/Navbar'
import Footer from '../components/layout/Footer/Footer'

/* =========================
   Locale Resolver
========================= */

function resolveLocale(locale: string | undefined) {
  return isLocale(locale) ? locale : 'en'
}

/* =========================
   Prerender Loader
========================= */

export async function loader({
  params,
}: LoaderFunctionArgs) {
  const locale = resolveLocale(params.locale)

  await setLocale(locale)

  return { locale }
}

/* =========================
   Client Loader
========================= */

export async function clientLoader({
  params,
}: ClientLoaderFunctionArgs) {
  const locale = resolveLocale(params.locale)

  await setLocale(locale)

  return { locale }
}

/* =========================
   Layout Component
========================= */

function LocaleLayout(): React.JSX.Element {
  const { locale: urlLocale } = useParams<{ locale: string }>()

  const locale = resolveLocale(urlLocale)

  const {
    preferences,
    updatePreference,
  } = usePreferences()

  useScrollManager()

  useLayoutEffect(() => {
    if (preferences.locale !== locale) {
      updatePreference('locale', locale)
    }
  }, [
    locale,
    preferences.locale,
    updatePreference,
  ])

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

export default LocaleLayout
