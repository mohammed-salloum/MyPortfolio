
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Button from '../../../ui/Button/Button'

import './Hero.css'

/* =========================
   Hero Section
========================= */

function Hero(): React.JSX.Element {
  const { t } = useTranslation()

  const { locale = 'en' } = useParams<{
    locale: string
  }>()

  const [isCvMenuOpen, setIsCvMenuOpen] = useState(false)

  const cvDropdownRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  /* =========================
     Reduced Motion
     Finish Entrance Animations
     Without Restarting Them
  ========================= */

  useLayoutEffect(() => {
    const root = document.documentElement
    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    function shouldReduceMotion(): boolean {
      return (
        root.dataset.reducedMotion === 'true' ||
        mediaQuery.matches
      )
    }

    function finishHeroAnimations(): void {
      if (!heroRef.current) return

      heroRef.current
        .getAnimations({ subtree: true })
        .forEach((animation) => {
          try {
            animation.finish()
          } catch {
            // Ignore animations that cannot be finished.
          }
        })
    }

    function handleReducedMotionChange(): void {
      if (shouldReduceMotion()) {
        finishHeroAnimations()
      }
    }

    // Handle the initial preference.
    handleReducedMotionChange()

    // Observe manual preference changes.
    const observer = new MutationObserver(
      handleReducedMotionChange,
    )

    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-reduced-motion'],
    })

    // Observe system preference changes.
    mediaQuery.addEventListener(
      'change',
      handleReducedMotionChange,
    )

    return () => {
      observer.disconnect()

      mediaQuery.removeEventListener(
        'change',
        handleReducedMotionChange,
      )
    }
  }, [])

  /* =========================
     Close Dropdown
  ========================= */

  useEffect(() => {
    if (!isCvMenuOpen) return

    function handlePointerDown(event: PointerEvent): void {
      if (
        event.target instanceof Node &&
        !cvDropdownRef.current?.contains(event.target)
      ) {
        setIsCvMenuOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key !== 'Escape') return

      setIsCvMenuOpen(false)

      cvDropdownRef.current
        ?.querySelector<HTMLButtonElement>('button')
        ?.focus()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isCvMenuOpen])

  /* =========================
     Render
  ========================= */

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero container-custom"
      aria-labelledby="hero-title"
    >
      {/* =========================
          Hero Content
      ========================= */}

      <div className="hero-content">
        {/* Introduction */}

        <span className="hero-greeting">
          {t('home.hero.greeting')}
        </span>

        <h1
          id="hero-title"
          className="hero-title"
        >
          {t('home.hero.name')}
        </h1>

        <h2 className="hero-subtitle">
          {t('home.hero.subtitle')}
        </h2>

        {/* Availability Status */}

        <div className="hero-availability">
          <span
            className="hero-availability-dot"
            aria-hidden="true"
          />

          <span>
            {t('home.hero.availability')}
          </span>
        </div>

        {/* Professional Introduction */}

        <p className="hero-description">
          {t('home.hero.description')}
        </p>

        {/* Primary Actions */}

        <div className="hero-actions">
          <Button
            as="link"
            to={`/${locale}/#projects`}
            className="hero-btn"
            icon={<i className="bi bi-briefcase" aria-hidden="true" />}
            iconPosition="start"
          >
            {t('home.hero.viewWork')}
          </Button>

          <Button
            as="link"
            to={`/${locale}/contact`}
            className="hero-btn-outline"
            icon={<i className="bi bi-envelope" aria-hidden="true" />}
            iconPosition="start"
          >
            {t('home.hero.contact')}
          </Button>

          {/* CV Download Dropdown */}

          <div
            ref={cvDropdownRef}
            className="hero-cv-dropdown"
          >
            <Button
              type="button"
              className="hero-btn-outline hero-cv-trigger"
              icon={<i className="bi bi-download" aria-hidden="true" />}
              iconPosition="start"
              aria-expanded={isCvMenuOpen}
              aria-controls="hero-cv-menu"
              onClick={() => setIsCvMenuOpen((open) => !open)}
            >
              {t('home.hero.downloadCV')}

              <i
                className={`bi bi-chevron-down hero-cv-chevron ${
                  isCvMenuOpen ? 'rotated' : ''
                }`}
                aria-hidden="true"
              />
            </Button>

            {isCvMenuOpen && (
              <div
                id="hero-cv-menu"
                className="hero-cv-menu"
                role="group"
                aria-label={t('home.hero.downloadCV')}
              >
                <a
                  href="/documents/Mohammed-Salloum-CV-EN.pdf"
                  download="Mohammed-Salloum-CV-EN.pdf"
                  className="hero-cv-option"
                  onClick={() => setIsCvMenuOpen(false)}
                >
                  <i
                    className="bi bi-file-earmark-pdf"
                    aria-hidden="true"
                  />

                  <span>
                    {t('home.hero.cvEnglish')}
                  </span>

                  <i
                    className="bi bi-download hero-cv-option-icon"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="/documents/Mohammed-Salloum-CV-DE.pdf"
                  download="Mohammed-Salloum-CV-DE.pdf"
                  className="hero-cv-option"
                  onClick={() => setIsCvMenuOpen(false)}
                >
                  <i
                    className="bi bi-file-earmark-pdf"
                    aria-hidden="true"
                  />

                  <span>
                    {t('home.hero.cvGerman')}
                  </span>

                  <i
                    className="bi bi-download hero-cv-option-icon"
                    aria-hidden="true"
                  />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =========================
          Profile Image
      ========================= */}

      <div className="hero-image-wrapper">
        <div className="hero-image">
          <img
            src="/images/profile.jpg"
            alt={t('home.hero.imageAlt')}
            width={600}
            height={600}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
