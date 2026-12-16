
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import './WorkAvailability.css'

function WorkAvailability(): React.JSX.Element {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const revealElements = Array.from(
      section.querySelectorAll<HTMLElement>(
        '.work-availability-reveal',
      ),
    )

    if (revealElements.length === 0) return

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    let observer: IntersectionObserver | null = null

    const isReducedMotion = (): boolean => {
      return (
        motionQuery.matches ||
        document.documentElement.dataset.reducedMotion === 'true'
      )
    }

    const markVisible = (element: HTMLElement): void => {
      element.classList.add('is-visible')
    }

    const showAllElements = (): void => {
      revealElements.forEach(markVisible)
    }

    const startObserver = (): void => {
      observer?.disconnect()
      observer = null

      // Keep elements that have already reached the viewport visible.
      revealElements.forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) {
          markVisible(element)
        }
      })

      if (isReducedMotion()) {
        section.classList.remove('reveal-ready')
        showAllElements()
        return
      }

      if (!('IntersectionObserver' in window)) {
        section.classList.remove('reveal-ready')
        showAllElements()
        return
      }

      section.classList.add('reveal-ready')

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const element = entry.target as HTMLElement

            markVisible(element)
            observer?.unobserve(element)
          })
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px -40px 0px',
        },
      )

      revealElements.forEach((element) => {
        if (!element.classList.contains('is-visible')) {
          observer?.observe(element)
        }
      })
    }

    const updateMotionPreference = (): void => {
      if (isReducedMotion()) {
        observer?.disconnect()
        observer = null

        section.classList.remove('reveal-ready')
        showAllElements()
        return
      }

      startObserver()
    }

    startObserver()

    const motionObserver = new MutationObserver(
      updateMotionPreference,
    )

    motionObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-reduced-motion'],
    })

    motionQuery.addEventListener(
      'change',
      updateMotionPreference,
    )

    return () => {
      observer?.disconnect()
      motionObserver.disconnect()

      motionQuery.removeEventListener(
        'change',
        updateMotionPreference,
      )

      section.classList.remove('reveal-ready')

      revealElements.forEach((element) => {
        element.classList.remove('is-visible')
      })
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="work-availability"
      aria-labelledby="work-availability-title"
    >
      <div className="work-availability-main">

        {/* Availability Status and Introduction */}

        <div className="work-availability-heading work-availability-reveal">
          <span className="work-availability-indicator">
            <span
              className="work-availability-dot"
              aria-hidden="true"
            />
            {t('contact.availability.status')}
          </span>

          <h2 id="work-availability-title">
            {t('contact.availability.title')}
          </h2>

          <p className="work-availability-description">
            {t('contact.availability.description')}
          </p>
        </div>

        {/* Work Preferences */}

        <div
          className="work-availability-options"
          role="group"
          aria-label={t('contact.availability.optionsLabel')}
        >
          {/* Work Location */}

          <div className="work-availability-option work-availability-reveal">
            <span
              className="work-availability-option-icon"
              aria-hidden="true"
            >
              <i className="bi bi-geo-alt" />
            </span>

            <div className="work-availability-option-content">
              <span className="work-availability-option-label">
                {t('contact.availability.workMode')}
              </span>

              <ul className="work-availability-tags">
                <li className="work-availability-tag">
                  {t('contact.availability.onsite')}
                </li>

                <li className="work-availability-tag">
                  {t('contact.availability.remote')}
                </li>

                <li className="work-availability-tag">
                  {t('contact.availability.hybrid')}
                </li>
              </ul>
            </div>
          </div>

          {/* Employment Type */}

          <div className="work-availability-option work-availability-reveal">
            <span
              className="work-availability-option-icon"
              aria-hidden="true"
            >
              <i className="bi bi-briefcase" />
            </span>

            <div className="work-availability-option-content">
              <span className="work-availability-option-label">
                {t('contact.availability.workType')}
              </span>

              <ul className="work-availability-tags">
                <li className="work-availability-tag">
                  {t('contact.availability.fullTime')}
                </li>

                <li className="work-availability-tag">
                  {t('contact.availability.partTime')}
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default WorkAvailability
