
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import {
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom'

import { useTranslation } from 'react-i18next'

import { usePreferences } from '../../../context/PreferencesContext'

import {
  isLocale,
  type Locale,
} from '../../../constants/locales'

import Button from '../../ui/Button/Button'

import './LanguageSwitcher.css'

/* =========================
   Languages
========================= */

// Available languages and their native display names.
const languages: {
  code: Locale
  nativeLabel: string
}[] = [
  {
    code: 'en',
    nativeLabel: 'English',
  },
  {
    code: 'ar',
    nativeLabel: 'العربية',
  },
  {
    code: 'de',
    nativeLabel: 'Deutsch',
  },
]

/* =========================
   Language Switcher
========================= */

function LanguageSwitcher(): React.JSX.Element {
  const { t } = useTranslation()

  const { preferences } = usePreferences()

  const { locale } = useParams<{ locale: string }>()

  const location = useLocation()
  const navigate = useNavigate()

  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const isChangingLocaleRef = useRef(false)

  const dropdownId = useId()
  const titleId = useId()

  // Track the current URL, including page sections.
  const locationKey =
    `${location.pathname}${location.search}${location.hash}`

  // Store the URL associated with the dropdown state.
  const [dropdownState, setDropdownState] = useState<{
    isOpen: boolean
    locationKey: string
  }>({
    isOpen: false,
    locationKey,
  })

  // Automatically hide the dropdown when the URL changes.
  const isDropdownVisible =
    dropdownState.isOpen &&
    dropdownState.locationKey === locationKey

  /* =========================
     Current Language
  ========================= */

  // Prefer the valid locale from the URL over the saved preference.
  const routeLocale = isLocale(locale) ? locale : null

  const currentLocale: Locale =
    routeLocale ?? preferences.locale

  const currentLanguage =
    languages.find(
      (language) => language.code === currentLocale,
    ) ?? languages[0]

  /* =========================
     Close Dropdown
  ========================= */

  const closeDropdown = useCallback((): void => {
    setDropdownState({
      isOpen: false,
      locationKey,
    })
  }, [locationKey])

  /* =========================
     Close on Outside Click
  ========================= */

  // Close the dropdown when clicking outside the component.
  useEffect(() => {
    if (!isDropdownVisible) return

    const handleOutsideClick = (
      event: PointerEvent,
    ): void => {
      const target = event.target

      if (
        target instanceof Node &&
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        closeDropdown()
      }
    }

    document.addEventListener(
      'pointerdown',
      handleOutsideClick,
    )

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick,
      )
    }
  }, [isDropdownVisible, closeDropdown])

  /* =========================
     Keyboard Support
  ========================= */

  // Allow users to close the dropdown using the Escape key.
  useEffect(() => {
    if (!isDropdownVisible) return

    const handleKeyDown = (
      event: KeyboardEvent,
    ): void => {
      if (event.key === 'Escape') {
        event.preventDefault()

        closeDropdown()
        triggerRef.current?.focus()
      }
    }

    document.addEventListener(
      'keydown',
      handleKeyDown,
    )

    return () => {
      document.removeEventListener(
        'keydown',
        handleKeyDown,
      )
    }
  }, [isDropdownVisible, closeDropdown])

  /* =========================
     Select Language
  ========================= */

  // Navigate to the equivalent route using the selected language.
  const handleLanguageChange = async (
    newLocale: Locale,
  ): Promise<void> => {
    if (isChangingLocaleRef.current) return

    if (newLocale === currentLocale) {
      closeDropdown()
      triggerRef.current?.focus()
      return
    }

    isChangingLocaleRef.current = true

    // Capture the exact current scroll position.
    const currentScrollY = window.scrollY

    // Remove the current locale prefix from the pathname.
    const pathWithoutLocale = location.pathname.replace(
      new RegExp(`^/${currentLocale}(?=/|$)`),
      '',
    )

    // Build the new localized URL.
    const newPath = `/${newLocale}${pathWithoutLocale}`

    // Close the dropdown before navigating.
    closeDropdown()

    try {
      // Load Cairo before switching to Arabic when required.
      const shouldLoadCairo =
        newLocale === 'ar' &&
        (
          preferences.fontFamily === 'auto' ||
          preferences.fontFamily === 'Cairo'
        )

      if (shouldLoadCairo) {
        await document.fonts.load(
          '400 16px "Cairo"',
          'العربية',
        )
      }
    } catch {
      // Continue navigation if the font cannot be loaded.
    }

    // Preserve query parameters, URL hash, and scroll position.
    navigate(
      {
        pathname: newPath,
        search: location.search,
        hash: location.hash,
      },
      {
        state: {
          preserveScroll: true,
          scrollY: currentScrollY,
        },
      },
    )

    isChangingLocaleRef.current = false
  }

  /* =========================
     Render
  ========================= */

  return (
    <div
      className="language-switcher"
      ref={containerRef}
    >
      {/* Dropdown Trigger */}

      <Button
        ref={triggerRef}
        type="button"
        variant="custom"
        size="custom"
        className={`language-trigger ${
          isDropdownVisible ? 'active' : ''
        }`}
        onClick={() => {
          setDropdownState({
            isOpen: !isDropdownVisible,
            locationKey,
          })
        }}
        aria-label={t('language.select')}
        data-tooltip={t('language.select')}
        aria-expanded={isDropdownVisible}
        aria-controls={dropdownId}
        icon={
          <i className="bi bi-globe2 language-icon" />
        }
      >
        <span className="language-current">
          {currentLanguage.code.toUpperCase()}
        </span>

        <i
          className={`bi bi-chevron-down language-chevron ${
            isDropdownVisible ? 'rotated' : ''
          }`}
          aria-hidden="true"
        />
      </Button>

      {/* Language Options */}

      {isDropdownVisible && (
        <div
          id={dropdownId}
          className="language-dropdown"
          role="group"
          aria-labelledby={titleId}
        >
          <span
            id={titleId}
            className="language-dropdown-title"
          >
            {t('language.title')}
          </span>

          {languages.map((language) => {
            const isSelected =
              currentLocale === language.code

            return (
              <Button
                key={language.code}
                type="button"
                variant="custom"
                size="custom"
                className={`language-option ${
                  isSelected ? 'selected' : ''
                }`}
                aria-pressed={isSelected}
                onClick={() => {
                  void handleLanguageChange(language.code)
                }}
              >
                <span className="language-option-code">
                  {language.code.toUpperCase()}
                </span>

                <span className="language-option-label">
                  {language.nativeLabel}
                </span>

                {isSelected && (
                  <i
                    className="bi bi-check2 language-check"
                    aria-hidden="true"
                  />
                )}
              </Button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default LanguageSwitcher