
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import './ByTheNumbers.css'

/* =========================
   Types & Constants
========================= */

const statistics = [
  {
    key: 'experience',
    icon: 'bi-briefcase',
  },
  {
    key: 'projects',
    icon: 'bi-code-square',
  },
  {
    key: 'languages',
    icon: 'bi-translate',
  },
] as const

const COUNT_DURATION = 1500

interface NumberValueProps {
  value: string
  active: boolean
}

/* =========================
   Number Value
========================= */

function NumberValue({
  value,
  active,
}: NumberValueProps): React.JSX.Element {
  const [count, setCount] = useState(0)

  const completedTargetRef = useRef<number | null>(null)

  const match = value.trim().match(/^(\d+)(.*)$/u)
  const target = match ? Number(match[1]) : null
  const suffix = match?.[2] ?? ''

  useEffect(() => {
    if (
      !active ||
      target === null ||
      completedTargetRef.current === target
    ) {
      return
    }

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    let animationFrame = 0
    let startTime: number | null = null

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
       Finish Counter
    ========================= */

    const finishCounter = (): void => {
      window.cancelAnimationFrame(animationFrame)

      completedTargetRef.current = target
      setCount(target)
    }

    /* =========================
       Counter Animation
    ========================= */

    const animate = (timestamp: number): void => {
      if (startTime === null) {
        startTime = timestamp
      }

      const elapsed = timestamp - startTime

      const progress = Math.min(
        elapsed / COUNT_DURATION,
        1,
      )

      // Ease Out Cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3)

      const nextCount = Math.floor(target * easedProgress)

      setCount(progress === 1 ? target : nextCount)

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(animate)
      } else {
        completedTargetRef.current = target
      }
    }

    /* =========================
       Update Motion Preference
    ========================= */

    const updateMotionPreference = (): void => {
      if (prefersReducedMotion()) {
        finishCounter()
      }
    }

    /* =========================
       Initial Setup
    ========================= */

    if (prefersReducedMotion()) {
      finishCounter()
    } else {
      animationFrame = window.requestAnimationFrame(animate)
    }

    motionQuery.addEventListener(
      'change',
      updateMotionPreference,
    )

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
      window.cancelAnimationFrame(animationFrame)

      motionQuery.removeEventListener(
        'change',
        updateMotionPreference,
      )

      preferenceObserver.disconnect()
    }
  }, [active, target])

  const displayedValue =
    target === null ? value : `${count}${suffix}`

  return (
    <p
      className="number-value"
      dir="ltr"
      aria-label={value}
    >
      {displayedValue}
    </p>
  )
}

/* =========================
   By The Numbers
========================= */

function ByTheNumbers(): React.JSX.Element {
  const { t } = useTranslation()

  const sectionRef = useRef<HTMLElement>(null)

  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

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
       Reveal Section
    ========================= */

    const revealSection = (): void => {
      section.classList.add('is-visible')
      section.classList.remove('is-reveal-ready')

      setIsVisible(true)
    }

    /* =========================
       Track Section Without
       Animation in Reduced Mode
    ========================= */

    const trackSectionWithoutAnimation = (): void => {
      if (section.classList.contains('is-visible')) {
        setIsVisible(true)
        return
      }

      if (!('IntersectionObserver' in window)) {
        revealSection()
        return
      }

      const rect = section.getBoundingClientRect()

      if (rect.top < window.innerHeight) {
        revealSection()
        return
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return

          revealSection()
          stopObserver()
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px',
        },
      )

      observer.observe(section)
    }

    /* =========================
       Start Normal Scroll Reveal
    ========================= */

    const startObserver = (): void => {
      if (section.classList.contains('is-visible')) {
        setIsVisible(true)
        return
      }

      if (!('IntersectionObserver' in window)) {
        revealSection()
        return
      }

      section.classList.add('is-reveal-ready')

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return

          revealSection()
          stopObserver()
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px',
        },
      )

      observer.observe(section)
    }

    /* =========================
       Update Motion Preference
    ========================= */

    const updateMotionPreference = (): void => {
      stopObserver()

      if (prefersReducedMotion()) {
        section.classList.remove('is-reveal-ready')

        trackSectionWithoutAnimation()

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

      section.classList.remove('is-reveal-ready')
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="numbers-section"
      aria-labelledby="numbers-title"
    >
      <div className="numbers-container">
        {/* Section Heading */}

        <header className="numbers-heading">
          <span className="numbers-label">
            {t('home.byTheNumbers.label')}
          </span>

          <h2 id="numbers-title">
            {t('home.byTheNumbers.titleStart')}{' '}
            <span>{t('home.byTheNumbers.titleHighlight')}</span>
          </h2>

          <p>
            {t('home.byTheNumbers.description')}
          </p>
        </header>

        {/* Statistics Grid */}

        <div className="numbers-grid">
          {statistics.map((statistic, index) => {
            const value = t(
              `home.byTheNumbers.items.${statistic.key}.value`,
            )

            return (
              <article
                className="number-card"
                key={statistic.key}
              >
                <div className="number-card-top">
                  <span
                    className="number-card-index"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span
                    className="number-icon"
                    aria-hidden="true"
                  >
                    <i className={`bi ${statistic.icon}`} />
                  </span>
                </div>

                <div className="number-content">
                  <NumberValue
                    value={value}
                    active={isVisible}
                  />

                  <h3 className="number-title">
                    {t(
                      `home.byTheNumbers.items.${statistic.key}.label`,
                    )}
                  </h3>

                  <p className="number-description">
                    {t(
                      `home.byTheNumbers.items.${statistic.key}.description`,
                    )}
                  </p>
                </div>

                <span
                  className="number-line"
                  aria-hidden="true"
                />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ByTheNumbers
