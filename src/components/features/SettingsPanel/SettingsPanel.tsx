
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from 'react'

import { useTranslation } from 'react-i18next'

import {
  type Theme,
  type FontFamily,
} from '../../../context/Preferences'

import { usePreferences } from '../../../context/PreferencesContext'

import Button from '../../ui/Button/Button'

import './SettingsPanel.css'

/* =========================
   Font Size Limits
========================= */

const MIN_FONT_SIZE = 14
const MAX_FONT_SIZE = 20

/* =========================
   Accent Colors
========================= */

const accentColors = [
  { key: 'teal', value: '#16dcd2' },
  { key: 'blue', value: '#5b9bff' },
  { key: 'violet', value: '#9b7cff' },
  { key: 'rose', value: '#f472b6' },
  { key: 'orange', value: '#f59e0b' },
] as const

/* =========================
   Theme Options
========================= */

const themeOptions: {
  value: Theme
  translationKey: string
  icon: string
}[] = [
  {
    value: 'dark',
    translationKey: 'theme.dark',
    icon: 'moon',
  },
  {
    value: 'light',
    translationKey: 'theme.light',
    icon: 'sun',
  },
  {
    value: 'system',
    translationKey: 'theme.system',
    icon: 'display',
  },
]

/* =========================
   Font Options
========================= */

const fontOptions: {
  value: FontFamily
  translationKey?: string
  label?: string
}[] = [
  {
    value: 'auto',
    translationKey: 'font.auto',
  },
  {
    value: 'Inter',
    label: 'Inter',
  },
  {
    value: 'Cairo',
    label: 'Cairo',
  },
  {
    value: 'system',
    translationKey: 'font.system',
  },
]

/* =========================
   Focus Management
========================= */

const FOCUSABLE_SELECTOR = [
  'button:not(:disabled)',
  'a[href]',
  'input:not(:disabled):not([type="hidden"])',
  'select:not(:disabled)',
  'textarea:not(:disabled)',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',')

function getFocusableElements(
  container: HTMLElement,
): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      FOCUSABLE_SELECTOR,
    ),
  ).filter((element) => {
    const style = window.getComputedStyle(element)

    return (
      element.getClientRects().length > 0 &&
      style.visibility !== 'hidden' &&
      style.display !== 'none' &&
      !element.matches(':disabled') &&
      !element.closest(
        '[hidden], [inert], [aria-hidden="true"]',
      )
    )
  })
}

/* =========================
   Settings Panel
========================= */

function SettingsPanel(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false)

  const [isFontDropdownOpen, setIsFontDropdownOpen] =
    useState(false)

  const { t } = useTranslation()

  const {
    preferences,
    updatePreference,
    resetPreferences,
  } = usePreferences()

  // References used for focus management and keyboard navigation.
  const panelRef = useRef<HTMLElement>(null)

  const triggerRef = useRef<
    HTMLButtonElement | HTMLAnchorElement
  >(null)

  const closeRef = useRef<
    HTMLButtonElement | HTMLAnchorElement
  >(null)

  const fontDropdownRef = useRef<HTMLDivElement>(null)

  const fontTriggerRef = useRef<
    HTMLButtonElement | HTMLAnchorElement
  >(null)

  const fontOptionRefs = useRef<
    Array<HTMLButtonElement | HTMLAnchorElement | null>
  >([])

  const fontDropdownId = useId()

  // Tracks whether the panel was opened to restore focus after closing.
  const wasOpenRef = useRef(false)

  /* =========================
     Open & Close
  ========================= */

  const openPanel = useCallback(() => {
    setIsOpen(true)

    window.dispatchEvent(
      new CustomEvent('settings-panel-change', {
        detail: true,
      }),
    )
  }, [])

  const closePanel = useCallback(() => {
    setIsFontDropdownOpen(false)
    setIsOpen(false)

    window.dispatchEvent(
      new CustomEvent('settings-panel-change', {
        detail: false,
      }),
    )
  }, [])

  /* =========================
     Restore Focus
  ========================= */

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true
      return
    }

    // Return focus to the trigger without changing page scroll.
    if (wasOpenRef.current) {
      triggerRef.current?.focus({
        preventScroll: true,
      })

      wasOpenRef.current = false
    }
  }, [isOpen])

  /* =========================
     Keyboard & Body Scroll
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const panel = panelRef.current

    if (!panel) return

    // Preserve the current body overflow before locking page scrolling.
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    // Move focus into the dialog after it has been rendered.
    const animationFrame = requestAnimationFrame(() => {
      const focusableElements = getFocusableElements(panel)

      const initialFocus =
        closeRef.current &&
        focusableElements.includes(closeRef.current)
          ? closeRef.current
          : focusableElements[0] ?? panel

      initialFocus.focus({
        preventScroll: true,
      })
    })

    /* =========================
       Keyboard Navigation
    ========================= */

    const handleKeyDown = (event: KeyboardEvent) => {
      // Close the dialog when Escape is pressed.
      if (event.key === 'Escape') {
        event.preventDefault()
        closePanel()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = getFocusableElements(panel)

      // Keep focus on the dialog if no focusable elements exist.
      if (!focusableElements.length) {
        event.preventDefault()

        panel.focus({
          preventScroll: true,
        })

        return
      }

      const firstElement = focusableElements[0]

      const lastElement =
        focusableElements[focusableElements.length - 1]

      const activeElement =
        document.activeElement as HTMLElement | null

      const activeIndex = activeElement
        ? focusableElements.indexOf(activeElement)
        : -1

      // Wrap focus to the last element when navigating backwards.
      if (
        event.shiftKey &&
        (activeIndex <= 0 || !panel.contains(activeElement))
      ) {
        event.preventDefault()

        lastElement.focus({
          preventScroll: true,
        })

        return
      }

      // Wrap focus to the first element when navigating forwards.
      if (
        !event.shiftKey &&
        (
          activeIndex === focusableElements.length - 1 ||
          activeIndex === -1
        )
      ) {
        event.preventDefault()

        firstElement.focus({
          preventScroll: true,
        })
      }
    }

    /* =========================
       Focus Containment
    ========================= */

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target

      // Allow focus to move freely inside the dialog.
      if (
        target instanceof Node &&
        panel.contains(target)
      ) {
        return
      }

      // Redirect focus back inside if it moves outside the dialog.
      const focusableElements = getFocusableElements(panel)

      const focusTarget =
        closeRef.current &&
        focusableElements.includes(closeRef.current)
          ? closeRef.current
          : focusableElements[0] ?? panel

      focusTarget.focus({
        preventScroll: true,
      })
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('focusin', handleFocusIn)

    return () => {
      // Cancel pending focus and restore the previous page scroll state.
      cancelAnimationFrame(animationFrame)

      document.body.style.overflow = previousOverflow

      document.removeEventListener(
        'keydown',
        handleKeyDown,
      )

      document.removeEventListener(
        'focusin',
        handleFocusIn,
      )
    }
  }, [isOpen, closePanel])

  /* =========================
     Font Dropdown
  ========================= */

  const closeFontDropdown = useCallback(
    (restoreFocus = false) => {
      setIsFontDropdownOpen(false)

      if (restoreFocus) {
        fontTriggerRef.current?.focus({
          preventScroll: true,
        })
      }
    },
    [],
  )

  // Close the font dropdown when clicking outside it.
  useEffect(() => {
    if (!isFontDropdownOpen) return

    const handleOutsideClick = (
      event: PointerEvent,
    ) => {
      const target = event.target

      if (
        target instanceof Node &&
        fontDropdownRef.current &&
        !fontDropdownRef.current.contains(target)
      ) {
        closeFontDropdown()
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
  }, [isFontDropdownOpen, closeFontDropdown])

  const handleFontDropdownKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
  ) => {
    const currentIndex = fontOptionRefs.current.findIndex(
      (option) => option === document.activeElement,
    )

    let nextIndex = currentIndex

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        nextIndex =
          currentIndex < 0
            ? 0
            : (currentIndex + 1) % fontOptions.length
        break

      case 'ArrowUp':
        event.preventDefault()
        nextIndex =
          currentIndex < 0
            ? fontOptions.length - 1
            : (currentIndex - 1 + fontOptions.length) %
              fontOptions.length
        break

      case 'Home':
        event.preventDefault()
        nextIndex = 0
        break

      case 'End':
        event.preventDefault()
        nextIndex = fontOptions.length - 1
        break

      case 'Escape':
        event.preventDefault()
        event.stopPropagation()
        closeFontDropdown(true)
        return

      default:
        return
    }

    fontOptionRefs.current[nextIndex]?.focus({
      preventScroll: true,
    })
  }

  const handleFontFamilyChange = (
    fontFamily: FontFamily,
  ) => {
    updatePreference('fontFamily', fontFamily)
    closeFontDropdown(true)
  }

  const selectedFont =
    fontOptions.find(
      (option) => option.value === preferences.fontFamily,
    ) ?? fontOptions[0]

  const selectedFontLabel = selectedFont.translationKey
    ? t(selectedFont.translationKey)
    : selectedFont.label

  /* =========================
     Font Size
  ========================= */

  const handleFontSizeChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = Number(event.target.value)

    if (!Number.isFinite(value)) return

    // Keep the selected value within the supported font size range.
    const fontSize = Math.min(
      MAX_FONT_SIZE,
      Math.max(MIN_FONT_SIZE, value),
    )

    updatePreference('fontSize', fontSize)
  }

  /* =========================
     Render
  ========================= */

  return (
    <>
      {/* Settings Trigger */}

      <Button
        ref={triggerRef}
        type="button"
        variant="custom"
        size="custom"
        className={`settings-trigger ${isOpen ? 'active' : ''}`}
        onClick={openPanel}
        aria-label={t('settings.open')}
        data-tooltip={t('settings.open')}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="settings-panel"
      >
        <i className="bi bi-gear" aria-hidden="true" />
      </Button>

      {/* Overlay */}

      {isOpen && (
        <div
          className="settings-overlay"
          onClick={closePanel}
          aria-hidden="true"
        />
      )}

      {/* Settings Dialog */}

      <aside
        ref={panelRef}
        id="settings-panel"
        tabIndex={-1}
        className={`settings-panel ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal={isOpen ? true : undefined}
        aria-labelledby="settings-title"
        aria-describedby="settings-description"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        {/* Header */}

        <div className="settings-header">
          <div className="settings-heading">
            <span className="settings-heading-icon">
              <i
                className="bi bi-sliders2"
                aria-hidden="true"
              />
            </span>

            <div>
              <h2 id="settings-title">
                {t('settings.title')}
              </h2>

              <p id="settings-description">
                {t('settings.description')}
              </p>
            </div>
          </div>

          <Button
            ref={closeRef}
            type="button"
            variant="custom"
            size="custom"
            className="settings-close"
            onClick={closePanel}
            aria-label={t('common.close')}
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </Button>
        </div>

        {/* Content */}

        <div className="settings-content">

          {/* Appearance */}

          <section className="settings-section">
            <div className="settings-section-title">
              <i
                className="bi bi-palette"
                aria-hidden="true"
              />

              <h3>{t('settings.appearance')}</h3>
            </div>

            {/* Theme Selection */}

            <div className="settings-control">
              <div className="settings-control-info">
                <span>{t('settings.theme')}</span>

                <small>
                  {t('settings.themeDescription')}
                </small>
              </div>

              <div
                className="settings-segmented"
                role="group"
                aria-label={t('settings.themeSelection')}
              >
                {themeOptions.map((item) => {
                  const isSelected =
                    preferences.theme === item.value

                  return (
                    <Button
                      key={item.value}
                      type="button"
                      variant="custom"
                      size="custom"
                      className={isSelected ? 'selected' : ''}
                      onClick={() =>
                        updatePreference('theme', item.value)
                      }
                      aria-pressed={isSelected}
                    >
                      <i
                        className={`bi bi-${item.icon}`}
                        aria-hidden="true"
                      />

                      <span>{t(item.translationKey)}</span>
                    </Button>
                  )
                })}
              </div>
            </div>

            {/* Accent Color Selection */}

            <div className="settings-control">
              <div className="settings-control-info">
                <span>{t('settings.accentColor')}</span>

                <small>
                  {t('settings.accentColorDescription')}
                </small>
              </div>

              <div
                className="settings-colors"
                role="group"
                aria-label={t('settings.accentColorSelection')}
              >
                {accentColors.map((color) => {
                  const isSelected =
                    preferences.accentColor === color.value

                  const colorName = t(`colors.${color.key}`)

                  return (
                    <Button
                      key={color.value}
                      type="button"
                      variant="custom"
                      size="custom"
                      className={`settings-color ${
                        isSelected ? 'selected' : ''
                      }`}
                      style={
                        {
                          '--swatch-color': color.value,
                        } as CSSProperties
                      }
                      onClick={() =>
                        updatePreference(
                          'accentColor',
                          color.value,
                        )
                      }
                      aria-label={colorName}
                      aria-pressed={isSelected}
                      title={colorName}
                    >
                      {isSelected && (
                        <i
                          className="bi bi-check2"
                          aria-hidden="true"
                        />
                      )}
                    </Button>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Typography */}

          <section className="settings-section">
            <div className="settings-section-title">
              <i
                className="bi bi-type"
                aria-hidden="true"
              />

              <h3>{t('settings.typography')}</h3>
            </div>

            {/* Font Family Selection */}

            <div className="settings-control">
              <div className="settings-control-info">
                <span>{t('settings.fontFamily')}</span>

                <small>
                  {t('settings.fontFamilyDescription')}
                </small>
              </div>

              <div
                ref={fontDropdownRef}
                className="settings-font-dropdown"
                onKeyDown={handleFontDropdownKeyDown}
              >
                <Button
                  ref={fontTriggerRef}
                  type="button"
                  variant="custom"
                  size="custom"
                  className={`settings-select-trigger ${
                    isFontDropdownOpen ? 'active' : ''
                  }`}
                  onClick={() =>
                    setIsFontDropdownOpen((previous) => !previous)
                  }
                  aria-label={t('settings.fontFamily')}
                  aria-haspopup="listbox"
                  aria-expanded={isFontDropdownOpen}
                  aria-controls={fontDropdownId}
                >
                  <span>{selectedFontLabel}</span>

                  <i
                    className={`bi bi-chevron-down settings-select-chevron ${
                      isFontDropdownOpen ? 'rotated' : ''
                    }`}
                    aria-hidden="true"
                  />
                </Button>

                {isFontDropdownOpen && (
                  <div
                    id={fontDropdownId}
                    className="settings-font-options"
                    role="listbox"
                    aria-label={t('settings.fontFamily')}
                  >
                    {fontOptions.map((option, index) => {
                      const isSelected =
                        preferences.fontFamily === option.value

                      const optionLabel = option.translationKey
                        ? t(option.translationKey)
                        : option.label

                      return (
                        <Button
                          key={option.value}
                          ref={(element) => {
                            fontOptionRefs.current[index] = element
                          }}
                          type="button"
                          variant="custom"
                          size="custom"
                          className={`settings-font-option ${
                            isSelected ? 'selected' : ''
                          }`}
                          role="option"
                          aria-selected={isSelected}
                          onClick={() =>
                            handleFontFamilyChange(option.value)
                          }
                        >
                          <span className="settings-font-option-label">
                            {optionLabel}
                          </span>

                          {isSelected && (
                            <i
                              className="bi bi-check2 settings-font-check"
                              aria-hidden="true"
                            />
                          )}
                        </Button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Font Size Selection */}

            <div className="settings-control">
              <div className="settings-control-info">
                <span>{t('settings.fontSize')}</span>

                <small>
                  {t('settings.fontSizeDescription')}
                </small>
              </div>

              <div className="settings-range">
                <span className="settings-range-small">A</span>

                <input
                  type="range"
                  min={MIN_FONT_SIZE}
                  max={MAX_FONT_SIZE}
                  step={1}
                  value={preferences.fontSize}
                  onChange={handleFontSizeChange}
                  aria-label={t('settings.fontSize')}
                  aria-valuemin={MIN_FONT_SIZE}
                  aria-valuemax={MAX_FONT_SIZE}
                  aria-valuenow={preferences.fontSize}
                  aria-valuetext={`${preferences.fontSize} ${t('settings.pixels')}`}
                />

                <span className="settings-range-large">A</span>

                <strong>
                  {preferences.fontSize}px
                </strong>
              </div>
            </div>
          </section>

          {/* Accessibility */}

          <section className="settings-section">
            <div className="settings-section-title">
              <i
                className="bi bi-universal-access"
                aria-hidden="true"
              />

              <h3>{t('settings.accessibility')}</h3>
            </div>

            {/* Reduced Motion */}

            <label className="settings-toggle-row">
              <span className="settings-control-info">
                <span>{t('settings.reducedMotion')}</span>

                <small>
                  {t('settings.reducedMotionDescription')}
                </small>
              </span>

              <input
                type="checkbox"
                checked={preferences.reducedMotion}
                onChange={(event) =>
                  updatePreference(
                    'reducedMotion',
                    event.target.checked,
                  )
                }
              />

              <span
                className="settings-toggle"
                aria-hidden="true"
              />
            </label>

            {/* High Contrast */}

            <label className="settings-toggle-row">
              <span className="settings-control-info">
                <span>{t('settings.highContrast')}</span>

                <small>
                  {t('settings.highContrastDescription')}
                </small>
              </span>

              <input
                type="checkbox"
                checked={preferences.highContrast}
                onChange={(event) =>
                  updatePreference(
                    'highContrast',
                    event.target.checked,
                  )
                }
              />

              <span
                className="settings-toggle"
                aria-hidden="true"
              />
            </label>
          </section>
        </div>

        {/* Footer */}

        <div className="settings-footer">
          <Button
            type="button"
            variant="custom"
            size="custom"
            className="settings-reset"
            onClick={resetPreferences}
          >
            <i
              className="bi bi-arrow-counterclockwise"
              aria-hidden="true"
            />

            {t('common.reset')}
          </Button>

          <span className="settings-version">
            {t('common.portfolio')}
          </span>
        </div>
      </aside>
    </>
  )
}

export default SettingsPanel
