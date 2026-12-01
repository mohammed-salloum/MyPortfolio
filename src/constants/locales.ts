
/**
 * Centralized configuration for supported application languages.
 * Keeps locale definitions consistent across the application.
 */
export const SUPPORTED_LOCALES = ['en', 'ar', 'de'] as const

/**
 * Derives the Locale type from SUPPORTED_LOCALES,
 * preventing unsupported locale values at the TypeScript level.
 */
export type Locale = (typeof SUPPORTED_LOCALES)[number]

/**
 * Checks whether a value is a valid supported locale.
 * Useful when validating values from URLs, storage, or external sources.
 */
export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === 'string' &&
    (SUPPORTED_LOCALES as readonly string[]).includes(value)
  )
}
