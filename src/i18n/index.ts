
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en/translation.json'
import ar from './locales/ar/translation.json'
import de from './locales/de/translation.json'

const supportedLocales = ['en', 'ar', 'de'] as const

const STORAGE_KEY = 'portfolio-preferences'

function getInitialLocale(): string {
  // URL has priority over saved preferences.
  if (typeof window !== 'undefined') {
    const localeFromUrl = window.location.pathname
      .split('/')
      .filter(Boolean)[0]

    if (
      localeFromUrl &&
      supportedLocales.includes(
        localeFromUrl as (typeof supportedLocales)[number]
      )
    ) {
      return localeFromUrl
    }
  }

  // Fallback to saved preferences.
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const preferences = JSON.parse(saved)

      if (
        supportedLocales.includes(
          preferences.locale as (typeof supportedLocales)[number]
        )
      ) {
        return preferences.locale
      }
    }
  } catch {
    // Use default locale.
  }

  return 'en'
}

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

    supportedLngs: supportedLocales,

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  })

export default i18n
