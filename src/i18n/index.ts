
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
   Initial Locale
========================= */

// Use the URL locale in the browser.
// During prerendering, English is the initial fallback.
function getInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'en'
  }

  const firstSegment = window.location.pathname
    .split('/')
    .filter(Boolean)[0]

  return isLocale(firstSegment)
    ? firstSegment
    : 'en'
}

/* =========================
   i18n Initialization
========================= */

const initializationPromise = i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
      de: { translation: de },
    },

    lng: getInitialLocale(),
    fallbackLng: 'en',

    supportedLngs: SUPPORTED_LOCALES,

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  })

/* =========================
   Locale Management
========================= */

export async function setLocale(locale: Locale): Promise<void> {
  // Ensure i18next is initialized before changing languages.
  await initializationPromise

  if (i18n.resolvedLanguage !== locale) {
    await i18n.changeLanguage(locale)
  }
}

export default i18n