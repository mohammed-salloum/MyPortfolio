
import {
  createContext,
  useContext,
} from 'react'

import type { Preferences } from './Preferences'

/* =========================
   Default Preferences
========================= */

// Default preferences used when no valid saved values exist.
export const DEFAULT_PREFERENCES: Preferences = {
  locale: 'en',
  theme: 'dark',
  accentColor: '#16dcd2',
  fontFamily: 'auto',
  fontSize: 16,
  reducedMotion: false,
  highContrast: false,
}

/* =========================
   Context Types
========================= */

// Exposes preferences and actions to the application.
export interface PreferencesContextType {
  preferences: Preferences

  updatePreference: <K extends keyof Preferences>(
    key: K,
    value: Preferences[K],
  ) => void

  resetPreferences: () => void
}

/* =========================
   Preferences Context
========================= */

// Provides a shared preferences state across the application.
export const PreferencesContext =
  createContext<PreferencesContextType | undefined>(
    undefined,
  )

/* =========================
   Custom Hook
========================= */

// Access preferences from components inside PreferencesProvider.
export function usePreferences(): PreferencesContextType {
  const context = useContext(PreferencesContext)

  if (!context) {
    throw new Error(
      'usePreferences must be used within PreferencesProvider',
    )
  }

  return context
}
