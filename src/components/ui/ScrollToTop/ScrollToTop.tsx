
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { useTranslation } from 'react-i18next'

import Button from '../Button/Button'

import { usePreferences } from '../../../context/PreferencesContext'

import './ScrollToTop.css'

/* =========================
   Scroll To Top
========================= */

function ScrollToTop(): React.JSX.Element {
  const { t } = useTranslation()
  const { preferences } = usePreferences()

  const [scrollProgress, setScrollProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] =
    useState(false)

  const buttonRef = useRef<HTMLButtonElement>(null)

  /* =========================
     Scroll Progress
  ========================= */

  useLayoutEffect(() => {
    let animationFrameId: number | null = null

    const updateProgress = (): void => {
      const documentHeight = document.documentElement.scrollHeight

      const scrollableHeight = Math.max(
        documentHeight - window.innerHeight,
        0,
      )

      const currentScroll = window.scrollY

      const progress = scrollableHeight > 0
        ? (currentScroll / scrollableHeight) * 100
        : 0

      const button = buttonRef.current

      if (
        currentScroll <= 300 &&
        button &&
        document.activeElement === button
      ) {
        button.blur()
      }

      setScrollProgress(Math.min(Math.max(progress, 0), 100))
      setIsVisible(currentScroll > 300)
    }

    const handleScroll = (): void => {
      if (animationFrameId !== null) {
        return
      }

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = null
        updateProgress()
      })
    }

    updateProgress()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)

      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId)
      }
    }
  }, [])

  /* =========================
     Settings Panel State
  ========================= */

  useEffect(() => {
    const handleSettingsChange = (event: Event): void => {
      const customEvent = event as CustomEvent<boolean>

      setIsSettingsOpen(customEvent.detail)
    }

    window.addEventListener(
      'settings-panel-change',
      handleSettingsChange,
    )

    return () => {
      window.removeEventListener(
        'settings-panel-change',
        handleSettingsChange,
      )
    }
  }, [])

  /* =========================
     Mobile Navigation State
  ========================= */

  useEffect(() => {
    const handleNavigationChange = (event: Event): void => {
      const customEvent = event as CustomEvent<boolean>

      setIsMobileNavigationOpen(customEvent.detail)
    }

    window.addEventListener(
      'mobile-navigation-change',
      handleNavigationChange,
    )

    return () => {
      window.removeEventListener(
        'mobile-navigation-change',
        handleNavigationChange,
      )
    }
  }, [])

  /* =========================
     Back To Top
  ========================= */

  const handleBackToTop = (): void => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const shouldReduceMotion =
      preferences.reducedMotion || prefersReducedMotion

    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    })
  }

  /* =========================
     Progress Ring
  ========================= */

  const circumference = 2 * Math.PI * 20

  const strokeOffset =
    circumference - (scrollProgress / 100) * circumference

  /* =========================
     Visibility
  ========================= */

  const shouldShowButton =
    isVisible &&
    !isSettingsOpen &&
    !isMobileNavigationOpen

  const buttonClassName = [
    'scroll-to-top',
    shouldShowButton && 'is-visible',
  ]
    .filter(Boolean)
    .join(' ')

  /* =========================
     Render
  ========================= */

  return (
    <Button
      ref={buttonRef}
      type="button"
      className={buttonClassName}
      onClick={handleBackToTop}
      aria-label={t('footer.backToTop')}
      aria-hidden={!shouldShowButton}
      tabIndex={shouldShowButton ? 0 : -1}
      data-tooltip={t('footer.backToTop')}
    >
      <svg
        className="scroll-to-top-progress"
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        <circle
          className="scroll-to-top-track"
          cx="24"
          cy="24"
          r="20"
        />

        <circle
          className="scroll-to-top-indicator"
          cx="24"
          cy="24"
          r="20"
          strokeDasharray={circumference}
          strokeDashoffset={strokeOffset}
        />
      </svg>

      <i className="bi bi-arrow-up" aria-hidden="true" />
    </Button>
  )
}

export default ScrollToTop