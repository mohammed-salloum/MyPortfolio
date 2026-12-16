
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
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

interface PreferencesSnapshot {
  preferences: Preferences
  isRestored: boolean
}

interface PreferencesStore {
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => PreferencesSnapshot
  getServerSnapshot: () => PreferencesSnapshot
  restore: (preferences: Preferences) => void
  updatePreferences: (
    updater: (previous: Preferences) => Preferences,
  ) => void
}

/* =========================
   Constants
========================= */

const STORAGE_KEY = 'portfolio-preferences'

const MIN_FONT_SIZE = 14
const MAX_FONT_SIZE = 20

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

function getAccentColorRgb(color: string): string {
  const hex = color.replace('#', '')

  const red = Number.parseInt(hex.slice(0, 2), 16)
  const green = Number.parseInt(hex.slice(2, 4), 16)
  const blue = Number.parseInt(hex.slice(4, 6), 16)

  return `${red}, ${green}, ${blue}`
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

function loadPreferences(initialLocale: Locale): Preferences {
  let savedPreferences: Partial<Preferences> = {}

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)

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
    // Use defaults if storage is unavailable or invalid.
  }

  return {
    // The URL locale always takes priority.
    locale: isLocale(initialLocale)
      ? initialLocale
      : DEFAULT_PREFERENCES.locale,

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
   Preferences Store
========================= */

function createPreferencesStore(
  initialLocale: Locale,
): PreferencesStore {
  const initialSnapshot: PreferencesSnapshot = {
    preferences: {
      ...DEFAULT_PREFERENCES,
      locale: initialLocale,
    },
    isRestored: false,
  }

  let snapshot = initialSnapshot

  const listeners = new Set<() => void>()

  const notify = (): void => {
    listeners.forEach((listener) => listener())
  }

  return {
    subscribe(listener) {
      listeners.add(listener)

      return () => {
        listeners.delete(listener)
      }
    },

    getSnapshot() {
      return snapshot
    },

    getServerSnapshot() {
      return initialSnapshot
    },

    restore(preferences) {
      snapshot = {
        preferences,
        isRestored: true,
      }

      notify()
    },

    updatePreferences(updater) {
      const nextPreferences = updater(snapshot.preferences)

      if (nextPreferences === snapshot.preferences) {
        return
      }

      snapshot = {
        ...snapshot,
        preferences: nextPreferences,
      }

      notify()
    },
  }
}

/* =========================
   Provider
========================= */

interface PreferencesProviderProps {
  children: ReactNode
  initialLocale: Locale
}

export function PreferencesProvider({
  children,
  initialLocale,
}: PreferencesProviderProps): React.JSX.Element {
  /*
   * Create a provider-local store.
   * Its initial snapshot is identical on the server
   * and the client's first render.
   */
  const [store] = useState<PreferencesStore>(
    () => createPreferencesStore(initialLocale),
  )

  const {
    preferences,
    isRestored,
  } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  )

  /* =========================
     Restore Saved Preferences
  ========================= */

  useLayoutEffect(() => {
    const savedPreferences = loadPreferences(initialLocale)

    store.restore(savedPreferences)
  }, [initialLocale, store])

  /* =========================
     Theme
  ========================= */

  useLayoutEffect(() => {
    // Preserve the preferences applied by the early script.
    if (!isRestored) return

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
  }, [
    preferences.theme,
    isRestored,
  ])

  /* =========================
     Locale, Direction & Font
  ========================= */

  useLayoutEffect(() => {
    if (!isRestored) return

    const root = document.documentElement

    root.lang = preferences.locale
    root.dir = preferences.locale === 'ar' ? 'rtl' : 'ltr'
    root.dataset.locale = preferences.locale

    root.style.setProperty(
      '--user-font-family',
      getUserFontFamily(
        preferences.fontFamily,
        preferences.locale,
      ),
    )
  }, [
    preferences.locale,
    preferences.fontFamily,
    isRestored,
  ])

  /* =========================
     Appearance
  ========================= */

  useLayoutEffect(() => {
    if (!isRestored) return

    const root = document.documentElement

    root.style.setProperty(
      '--user-accent-color',
      preferences.accentColor,
    )

    root.style.setProperty(
      '--user-accent-rgb',
      getAccentColorRgb(preferences.accentColor),
    )

    root.style.setProperty(
      '--user-font-size',
      `${preferences.fontSize}px`,
    )
  }, [
    preferences.accentColor,
    preferences.fontSize,
    isRestored,
  ])

  /* =========================
     Accessibility
  ========================= */

  useLayoutEffect(() => {
    if (!isRestored) return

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
    isRestored,
  ])

  /* =========================
     Save Preferences
  ========================= */

  useEffect(() => {
    // Do not overwrite saved preferences before restoration.
    if (!isRestored) return

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(preferences),
      )
    } catch {
      // Ignore storage errors.
    }
  }, [
    preferences,
    isRestored,
  ])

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

        store.updatePreferences((previous) => ({
          ...previous,
          fontSize,
        }))

        return
      }

      store.updatePreferences((previous) => ({
        ...previous,
        [key]: value,
      }))
    },
    [store],
  )

  /* =========================
     Reset Preferences
  ========================= */

  const resetPreferences = useCallback(() => {
    store.updatePreferences((previous) => ({
      ...DEFAULT_PREFERENCES,
      locale: previous.locale,
    }))
  }, [store])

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
