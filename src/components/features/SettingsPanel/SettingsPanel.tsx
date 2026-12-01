
import {
  useCallback,
  useEffect,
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
   Settings Panel
========================= */

function SettingsPanel(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false)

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

  // Tracks whether the panel was opened to restore focus after closing.
  const wasOpenRef = useRef(false)

  /* =========================
     Open & Close
  ========================= */

  const openPanel = useCallback(() => {
    setIsOpen(true)
  }, [])

  const closePanel = useCallback(() => {
    setIsOpen(false)
  }, [])

  /* =========================
     Restore Focus
  ========================= */

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true
      return
    }

    // Return focus to the trigger after the dialog closes.
    if (wasOpenRef.current) {
      triggerRef.current?.focus()
      wasOpenRef.current = false
    }
  }, [isOpen])

  /* =========================
     Keyboard & Body Scroll
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    // Preserve the current body overflow before locking page scrolling.
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    // Move focus into the dialog after it becomes visible.
    const animationFrame = requestAnimationFrame(() => {
      closeRef.current?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      // Close the dialog when Escape is pressed.
      if (event.key === 'Escape') {
        event.preventDefault()
        closePanel()
        return
      }

      if (event.key !== 'Tab') return

      const panel = panelRef.current

      if (!panel) return

      // Collect all potentially focusable elements inside the dialog.
      const focusableElements =
        panel.querySelectorAll<HTMLElement>(
          [
            'button:not(:disabled)',
            'a[href]',
            'input:not(:disabled)',
            'select:not(:disabled)',
            'textarea:not(:disabled)',
            '[tabindex]:not([tabindex="-1"])',
          ].join(','),
        )

      // Exclude hidden, disabled, or inaccessible elements.
      const visibleElements = Array.from(
        focusableElements,
      ).filter(
        (element) =>
          element.getClientRects().length > 0 &&
          !element.matches(':disabled') &&
          !element.closest('[inert], [aria-hidden="true"]'),
      )

      if (!visibleElements.length) return

      const firstElement = visibleElements[0]

      const lastElement =
        visibleElements[visibleElements.length - 1]

      const activeElement =
        document.activeElement as HTMLElement | null

      const activeIndex = activeElement
        ? visibleElements.indexOf(activeElement)
        : -1

      // Keep keyboard focus inside the dialog.
      if (event.shiftKey && activeIndex <= 0) {
        event.preventDefault()
        lastElement.focus()
      } else if (
        !event.shiftKey &&
        activeIndex === visibleElements.length - 1
      ) {
        event.preventDefault()
        firstElement.focus()
      } else if (!event.shiftKey && activeIndex === -1) {
        // Return focus to the first element if it moves outside the dialog.
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      // Cancel pending focus and restore the previous page scroll state.
      cancelAnimationFrame(animationFrame)

      document.body.style.overflow = previousOverflow

      document.removeEventListener(
        'keydown',
        handleKeyDown,
      )
    }
  }, [isOpen, closePanel])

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
     Font Family
  ========================= */

  const handleFontFamilyChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const fontFamily = event.target.value as FontFamily

    updatePreference('fontFamily', fontFamily)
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

              <select
                className="settings-select"
                value={preferences.fontFamily}
                onChange={handleFontFamilyChange}
                aria-label={t('settings.fontFamily')}
              >
                <option value="auto">
                  {t('font.auto')}
                </option>

                <option value="Inter">Inter</option>
                <option value="Cairo">Cairo</option>

                <option value="system">
                  {t('font.system')}
                </option>
              </select>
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
