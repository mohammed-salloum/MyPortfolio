
import { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Button from '../../../ui/Button/Button'

import './AboutPreview.css'

/* =========================
   Types
========================= */

const principles = [
  {
    key: 'userFirst',
    icon: 'bi-people',
    number: '01',
  },
  {
    key: 'cleanSimple',
    icon: 'bi-layers',
    number: '02',
  },
  {
    key: 'builtToLast',
    icon: 'bi-graph-up-arrow',
    number: '03',
  },
] as const

/* =========================
   About Preview
========================= */

function AboutPreview(): React.JSX.Element {
  const { t } = useTranslation()

  const { locale = 'en' } = useParams<{
    locale: string
  }>()

  const sectionRef = useRef<HTMLElement>(null)

  /* =========================
     Scroll Reveal & Reduced Motion
  ========================= */

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    let observer: IntersectionObserver | null = null

    const revealElements =
      Array.from(
        section.querySelectorAll<HTMLElement>('[data-reveal]'),
      )

    if (!revealElements.length) return

    const prefersReducedMotion = (): boolean => {
      return (
        motionQuery.matches ||
        document.documentElement.dataset.reducedMotion === 'true'
      )
    }

    const stopObserver = (): void => {
      observer?.disconnect()
      observer = null
    }

    // Marks elements that have already reached the viewport.
    const markPreviouslyReachedElements = (): void => {
      revealElements.forEach((element) => {
        if (element.classList.contains('is-visible')) return

        const rect = element.getBoundingClientRect()

        if (rect.top < window.innerHeight) {
          element.classList.add('is-visible')
        }
      })
    }

    // Tracks elements entering the viewport while reduced motion is enabled.
    const trackElementsWithoutAnimation = (): void => {
      if (!('IntersectionObserver' in window)) return

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const element = entry.target as HTMLElement

            element.classList.add('is-visible')
            observer?.unobserve(element)
          })
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px -40px 0px',
        },
      )

      revealElements.forEach((element) => {
        if (element.classList.contains('is-visible')) return

        observer?.observe(element)
      })
    }

    // Starts normal scroll reveal for elements not previously revealed.
    const startObserver = (): void => {
      section.classList.add('reveal-ready')

      if (!('IntersectionObserver' in window)) {
        section.classList.remove('reveal-ready')
        return
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const element = entry.target as HTMLElement

            element.classList.add('is-visible')
            observer?.unobserve(element)
          })
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px -40px 0px',
        },
      )

      revealElements.forEach((element) => {
        if (element.classList.contains('is-visible')) return

        observer?.observe(element)
      })
    }

    const updateMotionPreference = (): void => {
      stopObserver()

      if (prefersReducedMotion()) {
        // Show elements immediately without entrance animations.
        section.classList.remove('reveal-ready')

        // Preserve elements that have already reached the viewport.
        markPreviouslyReachedElements()

        // Track new elements without applying animations.
        trackElementsWithoutAnimation()

        return
      }

      // Restore scroll reveal only for elements not previously reached.
      startObserver()
    }

    // Initialize according to the current motion preference.
    updateMotionPreference()

    // Listen for system reduced motion changes.
    motionQuery.addEventListener(
      'change',
      updateMotionPreference,
    )

    // Listen for changes made through the portfolio settings.
    const settingsObserver = new MutationObserver(
      updateMotionPreference,
    )

    settingsObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-reduced-motion'],
    })

    return () => {
      stopObserver()

      motionQuery.removeEventListener(
        'change',
        updateMotionPreference,
      )

      settingsObserver.disconnect()

      section.classList.remove('reveal-ready')
    }
  }, [])

  /* =========================
     Render
  ========================= */

  return (
    <section
      ref={sectionRef}
      className="about-preview"
      id="about"
      aria-labelledby="about-preview-title"
    >
      <div className="about-preview-container container-custom">

        {/* Main Introduction */}

        <div className="about-preview-intro">

          {/* About Content */}

          <div className="about-preview-content">
            <span
              className="section-subtitle"
              data-reveal="intro-subtitle"
            >
              {t('home.aboutPreview.subtitle')}
            </span>

            <h2
              id="about-preview-title"
              data-reveal="intro-title"
            >
              {t('home.aboutPreview.title')}
              <span>
                {t('home.aboutPreview.titleHighlight')}
              </span>
            </h2>

            <p data-reveal="intro-description">
              {t('home.aboutPreview.description')}
            </p>

            <div data-reveal="intro-button">
              <Button
                as="link"
                to={`/${locale}/about`}
                className="about-preview-button"
                icon={
                  <span className="directional-arrow is-interactive">
                    →
                  </span>
                }
                iconPosition="end"
              >
                {t('home.aboutPreview.button')}
              </Button>
            </div>
          </div>

          {/* Development Philosophy */}

          <div
            className="about-preview-approach"
            data-reveal="approach"
          >
            <div className="about-preview-approach-header">
              <span className="about-preview-approach-label">
                {t('home.aboutPreview.approachLabel')}
              </span>

              <span
                className="about-preview-approach-icon"
                aria-hidden="true"
              >
                {'</>'}
              </span>
            </div>

            <h3>
              {t('home.aboutPreview.cardTitle')}
            </h3>

            <p>
              {t('home.aboutPreview.cardDescription')}
            </p>
          </div>

        </div>

        {/* Principles */}

        <div className="about-preview-principles">
          {principles.map((principle) => (
            <article
              className="about-preview-principle"
              data-reveal="principle"
              key={principle.key}
            >
              <div className="about-preview-principle-top">
                <span className="about-preview-principle-number">
                  {principle.number}
                </span>

                <span
                  className="about-preview-principle-icon"
                  aria-hidden="true"
                >
                  <i className={`bi ${principle.icon}`} />
                </span>
              </div>

              <h3>
                {t(
                  `home.aboutPreview.principles.${principle.key}.title`,
                )}
              </h3>

              <p>
                {t(
                  `home.aboutPreview.principles.${principle.key}.description`,
                )}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default AboutPreview
