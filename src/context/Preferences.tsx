
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

/* =========================
   Types
========================= */

export type Locale = 'en' | 'ar' | 'de'

export type Theme = 'dark' | 'light' | 'system'

export type FontFamily =
  | 'auto'
  | 'Inter'
  | 'Cairo'
  | 'system'

export interface Preferences {
  locale: Locale
  theme: Theme
  accentColor: string
  fontFamily: FontFamily
  fontSize: number
  reducedMotion: boolean
  highContrast: boolean
}

interface PreferencesContextType {
  preferences: Preferences

  updatePreference: <K extends keyof Preferences>(
    key: K,
    value: Preferences[K],
  ) => void

  resetPreferences: () => void
}

/* =========================
   Constants
========================= */

const STORAGE_KEY = 'portfolio-preferences'

const MIN_FONT_SIZE = 14
const MAX_FONT_SIZE = 20

export const DEFAULT_PREFERENCES: Preferences = {
  locale: 'en',
  theme: 'dark',
  accentColor: '#16dcd2',
  fontFamily: 'auto',
  fontSize: 16,
  reducedMotion: false,
  highContrast: false,
}

const SUPPORTED_LOCALES: Locale[] = [
  'en',
  'ar',
  'de',
]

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

function isLocale(value: unknown): value is Locale {
  return (
    typeof value === 'string' &&
    SUPPORTED_LOCALES.includes(value as Locale)
  )
}

function isTheme(value: unknown): value is Theme {
  return (
    typeof value === 'string' &&
    SUPPORTED_THEMES.includes(value as Theme)
  )
}

function isFontFamily(value: unknown): value is FontFamily {
  return (
    typeof value === 'string' &&
    SUPPORTED_FONTS.includes(value as FontFamily)
  )
}

function isValidAccentColor(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^#[0-9a-fA-F]{6}$/.test(value)
  )
}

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

function getLocaleFromPath(): Locale | null {
  if (typeof window === 'undefined') {
    return null
  }

  const pathLocale = window.location.pathname
    .split('/')
    .filter(Boolean)[0]

  return isLocale(pathLocale) ? pathLocale : null
}

/* =========================
   Font Helpers
========================= */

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
    // Use default preferences if storage is unavailable.
  }

  const savedLocale = isLocale(savedPreferences.locale)
    ? savedPreferences.locale
    : DEFAULT_PREFERENCES.locale

  // The URL locale takes priority over saved preferences.
  const locale = getLocaleFromPath() ?? savedLocale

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
   Context
========================= */

const PreferencesContext =
  createContext<PreferencesContextType | undefined>(
    undefined,
  )

interface PreferencesProviderProps {
  children: ReactNode
}

/* =========================
   Provider
========================= */

export function PreferencesProvider({
  children,
}: PreferencesProviderProps): React.JSX.Element {
  const [preferences, setPreferences] =
    useState<Preferences>(loadPreferences)

  /* =========================
     Theme
  ========================= */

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

  useEffect(() => {
    const root = document.documentElement

    root.lang = preferences.locale
    root.dir = preferences.locale === 'ar' ? 'rtl' : 'ltr'

    root.dataset.locale = preferences.locale
  }, [preferences.locale])

  /* =========================
     Appearance
  ========================= */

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

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(preferences),
      )
    } catch {
      // Storage may be unavailable.
    }
  }, [preferences])

  /* =========================
     Update Preference
  ========================= */

  const updatePreference = useCallback(
    <K extends keyof Preferences>(
      key: K,
      value: Preferences[K],
    ) => {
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

  const resetPreferences = useCallback(() => {
    setPreferences((previous) => ({
      ...DEFAULT_PREFERENCES,
      locale: previous.locale,
    }))
  }, [])

  /* =========================
     Context Value
  ========================= */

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

/* =========================
   Custom Hook
========================= */

export function usePreferences(): PreferencesContextType {
  const context = useContext(PreferencesContext)

  if (!context) {
    throw new Error(
      'usePreferences must be used within PreferencesProvider',
    )
  }

  return context
}
