
import { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Button from '../../../ui/Button/Button'
import BrandWatermark from '../../../branding/BrandWatermark/BrandWatermark'

import './ContactCTA.css'

function ContactCTA(): React.JSX.Element {
  const { t } = useTranslation()

  const { locale = 'en' } = useParams<{
    locale: string
  }>()

  const sectionRef = useRef<HTMLElement>(null)

  /* =========================
     Scroll Reveal
  ========================= */

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const card = section.querySelector<HTMLElement>(
      '[data-reveal="card"]',
    )

    if (!card) return

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    let observer: IntersectionObserver | null = null

    /* =========================
       Motion Preference
    ========================= */

    const prefersReducedMotion = (): boolean => {
      return (
        motionQuery.matches ||
        document.documentElement.dataset.reducedMotion === 'true'
      )
    }

    /* =========================
       Observer Cleanup
    ========================= */

    const stopObserver = (): void => {
      observer?.disconnect()
      observer = null
    }

    /* =========================
       Reveal Card
    ========================= */

    const revealCard = (): void => {
      card.classList.add('is-visible')
    }

    /* =========================
       Track Card Without
       Animation in Reduced Mode
    ========================= */

    const trackCardWithoutAnimation = (): void => {
      if (card.classList.contains('is-visible')) return

      if (!('IntersectionObserver' in window)) {
        revealCard()
        return
      }

      const rect = card.getBoundingClientRect()

      if (rect.top < window.innerHeight) {
        revealCard()
        return
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return

          revealCard()
          stopObserver()
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -30px 0px',
        },
      )

      observer.observe(card)
    }

    /* =========================
       Start Normal Scroll Reveal
    ========================= */

    const startObserver = (): void => {
      if (card.classList.contains('is-visible')) return

      if (!('IntersectionObserver' in window)) {
        revealCard()
        return
      }

      section.classList.add('reveal-ready')

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return

          revealCard()
          stopObserver()
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -30px 0px',
        },
      )

      observer.observe(card)
    }

    /* =========================
       Update Motion Preference
    ========================= */

    const updateMotionPreference = (): void => {
      stopObserver()

      if (prefersReducedMotion()) {
        section.classList.remove('reveal-ready')

        trackCardWithoutAnimation()

        return
      }

      startObserver()
    }

    /* =========================
       Initial Setup
    ========================= */

    updateMotionPreference()

    /* =========================
       System Motion Preference
    ========================= */

    motionQuery.addEventListener(
      'change',
      updateMotionPreference,
    )

    /* =========================
       Website Motion Preference
    ========================= */

    const preferenceObserver = new MutationObserver(() => {
      updateMotionPreference()
    })

    preferenceObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-reduced-motion'],
    })

    /* =========================
       Cleanup
    ========================= */

    return () => {
      stopObserver()

      motionQuery.removeEventListener(
        'change',
        updateMotionPreference,
      )

      preferenceObserver.disconnect()

      section.classList.remove('reveal-ready')
    }
  }, [])

  /* =========================
     Render
  ========================= */

  return (
    <section
      ref={sectionRef}
      className="contact-cta-section container-custom"
      aria-labelledby="contact-cta-title"
    >
      <div
        className="contact-cta-card"
        data-reveal="card"
      >
        <BrandWatermark className="contact-cta-watermark" />

        <div className="contact-cta-content">
          <div className="contact-cta-main">
            <span className="contact-cta-label">
              {t('home.contactCTA.label')}
            </span>

            <h2
              className="contact-cta-title"
              id="contact-cta-title"
            >
              {t('home.contactCTA.titleStart')}{' '}
              <span>
                {t('home.contactCTA.titleHighlight')}
              </span>{' '}
              {t('home.contactCTA.titleEnd')}
            </h2>

            <p className="contact-cta-description">
              {t('home.contactCTA.description')}
            </p>
          </div>

          <div className="contact-cta-action">
            <Button
              as="link"
              to={`/${locale}/contact`}
              className="contact-cta-button"
              icon={
                <i
                  className="bi bi-arrow-up-right directional-arrow directional-arrow-diagonal is-interactive"
                  aria-hidden="true"
                />
              }
              iconPosition="end"
            >
              {t('home.contactCTA.button')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA
