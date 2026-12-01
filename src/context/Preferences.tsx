
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import {
  isLocale,
  type Locale,
} from '../constants/locales'

import {
  DEFAULT_PREFERENCES,
  PreferencesContext,
} from './PreferencesContext'

export type { Locale } from '../constants/locales'

/* =========================
   Types
========================= */

// Available appearance and accessibility preferences.
export type Theme = 'dark' | 'light' | 'system'

export type FontFamily =
  | 'auto'
  | 'Inter'
  | 'Cairo'
  | 'system'

// Defines the complete set of user preferences.
export interface Preferences {
  locale: Locale
  theme: Theme
  accentColor: string
  fontFamily: FontFamily
  fontSize: number
  reducedMotion: boolean
  highContrast: boolean
}

/* =========================
   Constants
========================= */

// Key used to persist preferences in local storage.
const STORAGE_KEY = 'portfolio-preferences'

// Supported font size boundaries.
const MIN_FONT_SIZE = 14
const MAX_FONT_SIZE = 20

// Allowed theme and font values.
const SUPPORTED_THEMES: Theme[] = [
  'dark',
  'light',
  'system',
]

const SUPPORTED_FONTS: FontFamily[] = [
  'auto',
  'Inter',
  'Cairo',
  'system',
]

/* =========================
   Validation Helpers
========================= */

// Validate theme values loaded from external sources.
function isTheme(value: unknown): value is Theme {
  return (
    typeof value === 'string' &&
    SUPPORTED_THEMES.includes(value as Theme)
  )
}

// Validate font family values.
function isFontFamily(value: unknown): value is FontFamily {
  return (
    typeof value === 'string' &&
    SUPPORTED_FONTS.includes(value as FontFamily)
  )
}

// Accept only six-digit hexadecimal color values.
function isValidAccentColor(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^#[0-9a-fA-F]{6}$/.test(value)
  )
}

// Ensure font size is an integer within the supported range.
function isValidFontSize(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= MIN_FONT_SIZE &&
    value <= MAX_FONT_SIZE
  )
}

/* =========================
   Locale Helpers
========================= */

// Resolve the initial locale using the URL and saved preference.
function getInitialLocale(savedLocale: Locale): Locale {
  if (typeof window === 'undefined') {
    return savedLocale
  }

  const pathSegments = window.location.pathname
    .split('/')
    .filter(Boolean)

  const localeFromPath = pathSegments[0]

  // Use the saved locale when opening the root URL.
  if (!localeFromPath) {
    return savedLocale
  }

  // A valid URL locale always takes priority.
  if (isLocale(localeFromPath)) {
    return localeFromPath
  }

  // Unsupported routes use English, matching App.tsx.
  return DEFAULT_PREFERENCES.locale
}

/* =========================
   Font Helpers
========================= */

// Resolve the effective font family based on the selected preference and locale.
function getUserFontFamily(
  fontFamily: FontFamily,
  locale: Locale,
): string {
  if (fontFamily === 'auto') {
    return locale === 'ar'
      ? 'var(--font-arabic)'
      : 'var(--font-primary)'
  }

  if (fontFamily === 'system') {
    return 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  }

  return `"${fontFamily}", sans-serif`
}

/* =========================
   Storage
========================= */

// Load saved preferences, validate each value, and fall back to defaults.
function loadPreferences(): Preferences {
  let savedPreferences: Partial<Preferences> = {}

  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed: unknown = JSON.parse(saved)

      if (
        typeof parsed === 'object' &&
        parsed !== null &&
        !Array.isArray(parsed)
      ) {
        savedPreferences = parsed as Partial<Preferences>
      }
    }
  } catch {
    // Use default values if storage is unavailable or contains invalid data.
  }

  const savedLocale = isLocale(savedPreferences.locale)
    ? savedPreferences.locale
    : DEFAULT_PREFERENCES.locale

  // Resolve the locale consistently with the application routing.
  const locale = getInitialLocale(savedLocale)

  return {
    locale,

    theme: isTheme(savedPreferences.theme)
      ? savedPreferences.theme
      : DEFAULT_PREFERENCES.theme,

    accentColor: isValidAccentColor(savedPreferences.accentColor)
      ? savedPreferences.accentColor
      : DEFAULT_PREFERENCES.accentColor,

    fontFamily: isFontFamily(savedPreferences.fontFamily)
      ? savedPreferences.fontFamily
      : DEFAULT_PREFERENCES.fontFamily,

    fontSize: isValidFontSize(savedPreferences.fontSize)
      ? savedPreferences.fontSize
      : DEFAULT_PREFERENCES.fontSize,

    reducedMotion:
      typeof savedPreferences.reducedMotion === 'boolean'
        ? savedPreferences.reducedMotion
        : DEFAULT_PREFERENCES.reducedMotion,

    highContrast:
      typeof savedPreferences.highContrast === 'boolean'
        ? savedPreferences.highContrast
        : DEFAULT_PREFERENCES.highContrast,
  }
}

/* =========================
   Provider
========================= */

interface PreferencesProviderProps {
  children: ReactNode
}

export function PreferencesProvider({
  children,
}: PreferencesProviderProps): React.JSX.Element {
  // Initialize preferences once using saved values or defaults.
  const [preferences, setPreferences] =
    useState<Preferences>(loadPreferences)

  /* =========================
     Theme
  ========================= */

  // Apply the selected theme and track system theme changes when needed.
  useEffect(() => {
    const root = document.documentElement

    root.dataset.themePreference = preferences.theme

    if (preferences.theme !== 'system') {
      root.dataset.theme = preferences.theme
      return
    }

    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)',
    )

    const applySystemTheme = (): void => {
      root.dataset.theme = mediaQuery.matches
        ? 'dark'
        : 'light'
    }

    applySystemTheme()

    mediaQuery.addEventListener('change', applySystemTheme)

    return () => {
      mediaQuery.removeEventListener('change', applySystemTheme)
    }
  }, [preferences.theme])

  /* =========================
     Locale & Direction
  ========================= */

  // Synchronize document language and text direction before browser paint.
  useLayoutEffect(() => {
    const root = document.documentElement

    root.lang = preferences.locale
    root.dir = preferences.locale === 'ar' ? 'rtl' : 'ltr'
    root.dataset.locale = preferences.locale
  }, [preferences.locale])

  /* =========================
     Appearance
  ========================= */

  // Apply user-selected colors, typography, and font size through CSS variables.
  useEffect(() => {
    const root = document.documentElement

    root.style.setProperty(
      '--user-accent-color',
      preferences.accentColor,
    )

    root.style.setProperty(
      '--user-font-family',
      getUserFontFamily(
        preferences.fontFamily,
        preferences.locale,
      ),
    )

    root.style.setProperty(
      '--user-font-size',
      `${preferences.fontSize}px`,
    )
  }, [
    preferences.accentColor,
    preferences.fontFamily,
    preferences.fontSize,
    preferences.locale,
  ])

  /* =========================
     Accessibility
  ========================= */

  // Expose accessibility preferences as data attributes for CSS.
  useEffect(() => {
    const root = document.documentElement

    root.dataset.reducedMotion = String(
      preferences.reducedMotion,
    )

    root.dataset.highContrast = String(
      preferences.highContrast,
    )
  }, [
    preferences.reducedMotion,
    preferences.highContrast,
  ])

  /* =========================
     Save Preferences
  ========================= */

  // Persist preference changes so they are restored on the next visit.
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(preferences),
      )
    } catch {
      // Ignore storage errors without interrupting the application.
    }
  }, [preferences])

  /* =========================
     Update Preference
  ========================= */

  // Update a single preference while preserving the remaining values.
  const updatePreference = useCallback(
    <K extends keyof Preferences>(
      key: K,
      value: Preferences[K],
    ) => {
      // Clamp font size to the supported minimum and maximum values.
      if (key === 'fontSize') {
        const requestedSize = value as number

        const fontSize = Number.isFinite(requestedSize)
          ? Math.min(
              MAX_FONT_SIZE,
              Math.max(
                MIN_FONT_SIZE,
                Math.round(requestedSize),
              ),
            )
          : DEFAULT_PREFERENCES.fontSize

        setPreferences((previous) => ({
          ...previous,
          fontSize,
        }))

        return
      }

      setPreferences((previous) => ({
        ...previous,
        [key]: value,
      }))
    },
    [],
  )

  /* =========================
     Reset Preferences
  ========================= */

  // Restore default preferences while preserving the current language.
  const resetPreferences = useCallback(() => {
    setPreferences((previous) => ({
      ...DEFAULT_PREFERENCES,
      locale: previous.locale,
    }))
  }, [])

  /* =========================
     Context Value
  ========================= */

  // Memoize the context value to avoid unnecessary consumer updates.
  const contextValue = useMemo(
    () => ({
      preferences,
      updatePreference,
      resetPreferences,
    }),
    [
      preferences,
      updatePreference,
      resetPreferences,
    ],
  )

  /* =========================
     Render
  ========================= */

  return (
    <PreferencesContext.Provider value={contextValue}>
      {children}
    </PreferencesContext.Provider>
  )
}
