
import {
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

import {
  usePreferences,
  type Locale,
} from '../../context/Preferences'

import Button from '../Button/Button'

import './LanguageSwitcher.css'

/* =========================
   Languages
========================= */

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
  const [isOpen, setIsOpen] = useState(false)

  const { t, i18n } = useTranslation()

  const {
    preferences,
    updatePreference,
  } = usePreferences()

  const { locale } = useParams<{ locale: string }>()

  const location = useLocation()
  const navigate = useNavigate()

  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const dropdownId = useId()
  const titleId = useId()

  /* =========================
     Current Language
  ========================= */

  const routeLocale = languages.find(
    (language) => language.code === locale,
  )?.code

  const currentLocale: Locale =
    routeLocale ?? preferences.locale

  const currentLanguage =
    languages.find(
      (language) => language.code === currentLocale,
    ) ?? languages[0]

  /* =========================
     Sync Route Locale
  ========================= */

  useEffect(() => {
    if (!routeLocale) return

    // Synchronize saved preferences with the URL.
    if (preferences.locale !== routeLocale) {
      updatePreference('locale', routeLocale)
    }

    // Synchronize the translation language.
    if (i18n.resolvedLanguage !== routeLocale) {
      void i18n.changeLanguage(routeLocale)
    }
  }, [
    routeLocale,
    preferences.locale,
    updatePreference,
    i18n,
  ])

  /* =========================
     Close on Outside Click
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const handleOutsideClick = (
      event: PointerEvent,
    ): void => {
      const target = event.target

      if (
        target instanceof Node &&
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        setIsOpen(false)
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
  }, [isOpen])

  /* =========================
     Keyboard Support
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (
      event: KeyboardEvent,
    ): void => {
      if (event.key === 'Escape') {
        event.preventDefault()

        setIsOpen(false)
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
  }, [isOpen])

  /* =========================
     Close on Navigation
  ========================= */

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  /* =========================
     Select Language
  ========================= */

  const handleLanguageChange = (
    newLocale: Locale,
  ): void => {
    if (newLocale === currentLocale) {
      setIsOpen(false)
      triggerRef.current?.focus()
      return
    }

    // Remove the existing locale from the pathname.
    const pathWithoutLocale = location.pathname.replace(
      /^\/(en|ar|de)(?=\/|$)/,
      '',
    )

    // Build the new localized URL.
    const newPath = `/${newLocale}${pathWithoutLocale}`

    // Update saved preferences.
    updatePreference('locale', newLocale)

    // Update the translation language.
    void i18n.changeLanguage(newLocale)

    // Navigate while preserving search and hash.
    navigate({
      pathname: newPath,
      search: location.search,
      hash: location.hash,
    })

    setIsOpen(false)
    triggerRef.current?.focus()
  }

  /* =========================
     Render
  ========================= */

  return (
    <div
      className="language-switcher"
      ref={containerRef}
    >
      {/* Trigger */}

      <Button
        ref={triggerRef}
        type="button"
        variant="custom"
        size="custom"
        className={`language-trigger ${
          isOpen ? 'active' : ''
        }`}
        onClick={() => {
          setIsOpen((previous) => !previous)
        }}
        aria-label={t('language.select')}
        aria-expanded={isOpen}
        aria-controls={dropdownId}
        icon={
          <i
            className="bi bi-globe2 language-icon"
          />
        }
      >
        <span className="language-current">
          {currentLanguage.code.toUpperCase()}
        </span>

        <i
          className={`bi bi-chevron-down language-chevron ${
            isOpen ? 'rotated' : ''
          }`}
          aria-hidden="true"
        />
      </Button>

      {/* Dropdown */}

      {isOpen && (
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
                  handleLanguageChange(language.code)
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
