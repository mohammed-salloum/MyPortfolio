
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en/translation.json'
import ar from './locales/ar/translation.json'
import de from './locales/de/translation.json'

import {
  isLocale,
  SUPPORTED_LOCALES,
  type Locale,
} from '../constants/locales'

/* =========================
   Constants
========================= */

// Key used to retrieve the user's saved preferences.
const STORAGE_KEY = 'portfolio-preferences'

/* =========================
   Initial Locale
========================= */

// Determine the initial language using the following priority:
// 1. Valid locale specified in the URL.
// 2. Saved locale when opening the root URL.
// 3. Default locale (English) for unsupported routes.
function getInitialLocale(): Locale {
  if (typeof window !== 'undefined') {
    const pathSegments = window.location.pathname
      .split('/')
      .filter(Boolean)

    const localeFromUrl = pathSegments[0]

    // A valid URL locale always takes priority.
    if (isLocale(localeFromUrl)) {
      return localeFromUrl
    }

    // Unsupported routes are redirected to English by App.tsx.
    if (localeFromUrl) {
      return 'en'
    }
  }

  // Read the saved locale when opening the root URL.
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed: unknown = JSON.parse(saved)

      if (
        typeof parsed === 'object' &&
        parsed !== null &&
        !Array.isArray(parsed)
      ) {
        const savedLocale = (
          parsed as Record<string, unknown>
        ).locale

        if (isLocale(savedLocale)) {
          return savedLocale
        }
      }
    }
  } catch {
    // Use the default locale if storage is unavailable or invalid.
  }

  return 'en'
}

/* =========================
   i18n Initialization
========================= */

// Register the React integration and initialize translation resources.
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
      de: { translation: de },
    },

    lng: getInitialLocale(),
    fallbackLng: 'en',

    // Keep supported languages consistent across the application.
    supportedLngs: SUPPORTED_LOCALES,

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  })

export default i18n
