
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

import './DevelopmentProcess.css'

/* =========================
   Types & Constants
========================= */

const steps = [
  {
    key: 'discovery',
    icon: 'bi-search',
    number: '01',
  },
  {
    key: 'design',
    icon: 'bi-pencil-square',
    number: '02',
  },
  {
    key: 'development',
    icon: 'bi-code-slash',
    number: '03',
  },
  {
    key: 'testing',
    icon: 'bi-clipboard-check',
    number: '04',
  },
  {
    key: 'deployment',
    icon: 'bi-rocket-takeoff',
    number: '05',
  },
] as const

const STEP_DURATION = 2800
const MOBILE_TRACK_TOP = 26

const getReducedMotionPreference = (): boolean => {
  if (typeof window === 'undefined') return false

  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.reducedMotion === 'true'
  )
}

/* =========================
   Development Process
========================= */

function DevelopmentProcess(): React.JSX.Element {
  const { t } = useTranslation()

  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const lastStepMarkerRef = useRef<HTMLDivElement>(null)

  const [activeStep, setActiveStep] = useState(0)
  const [isInView, setIsInView] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(
    getReducedMotionPreference,
  )

  /* =========================
     Reduced Motion Preference
  ========================= */

  useEffect(() => {
    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    const updateMotionPreference = (): void => {
      setReducedMotion(getReducedMotionPreference())
    }

    motionQuery.addEventListener('change', updateMotionPreference)

    const settingsObserver = new MutationObserver(
      updateMotionPreference,
    )

    settingsObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-reduced-motion'],
    })

    return () => {
      motionQuery.removeEventListener(
        'change',
        updateMotionPreference,
      )

      settingsObserver.disconnect()
    }
  }, [])

  /* =========================
     Mobile Track Measurement
  ========================= */

  useEffect(() => {
    const timeline = timelineRef.current
    const lastMarker = lastStepMarkerRef.current

    if (!timeline || !lastMarker) return

    const updateTrackHeight = (): void => {
      const timelineRect = timeline.getBoundingClientRect()
      const markerRect = lastMarker.getBoundingClientRect()

      const lastMarkerCenter =
        markerRect.top + markerRect.height / 2

      const trackHeight = Math.max(
        0,
        lastMarkerCenter -
          timelineRect.top -
          MOBILE_TRACK_TOP,
      )

      timeline.style.setProperty(
        '--mobile-track-height',
        `${trackHeight}px`,
      )
    }

    updateTrackHeight()

    if (typeof ResizeObserver !== 'undefined') {
      const resizeObserver = new ResizeObserver(updateTrackHeight)

      resizeObserver.observe(timeline)
      resizeObserver.observe(lastMarker)

      return () => resizeObserver.disconnect()
    }

    window.addEventListener('resize', updateTrackHeight)

    return () => {
      window.removeEventListener('resize', updateTrackHeight)
    }
  }, [])

  /* =========================
     Heading Scroll Reveal
  ========================= */

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    const revealElements = Array.from(
      section.querySelectorAll<HTMLElement>(
        '.development-process-heading [data-reveal]',
      ),
    )

    if (!revealElements.length) return

    let observer: IntersectionObserver | null = null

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

    const revealAllElements = (): void => {
      revealElements.forEach((element) => {
        element.classList.add('is-visible')
      })
    }

    const startObserver = (): void => {
      stopObserver()

      if (prefersReducedMotion()) {
        section.classList.remove('reveal-ready')
        revealAllElements()
        return
      }

      if (typeof IntersectionObserver === 'undefined') {
        section.classList.remove('reveal-ready')
        revealAllElements()
        return
      }

      section.classList.add('reveal-ready')

      const currentObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const element = entry.target as HTMLElement

            element.classList.add('is-visible')
            currentObserver.unobserve(element)
          })
        },
        {
          threshold: 0,
          rootMargin: '0px 0px -40px 0px',
        },
      )

      observer = currentObserver

      revealElements.forEach((element) => {
        if (!element.classList.contains('is-visible')) {
          currentObserver.observe(element)
        }
      })
    }

    startObserver()

    motionQuery.addEventListener('change', startObserver)

    const settingsObserver = new MutationObserver(startObserver)

    settingsObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-reduced-motion'],
    })

    return () => {
      stopObserver()

      motionQuery.removeEventListener('change', startObserver)
      settingsObserver.disconnect()

      section.classList.remove('reveal-ready')
    }
  }, [])

  /* =========================
     Section Visibility
  ========================= */

  useEffect(() => {
    const section = sectionRef.current

    if (!section || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -40px 0px',
      },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  /* =========================
     Automatic Timeline
  ========================= */

  useEffect(() => {
    if (!isInView || reducedMotion) return

    const timeout = window.setTimeout(() => {
      setActiveStep((current) => {
        return (current + 1) % steps.length
      })
    }, STEP_DURATION)

    return () => window.clearTimeout(timeout)
  }, [activeStep, isInView, reducedMotion])

  /* =========================
     Progress
  ========================= */

  const progress = reducedMotion
    ? 0
    : (activeStep / (steps.length - 1)) * 100

  const timelineStyle: CSSProperties & {
    '--timeline-progress': string
  } = {
    '--timeline-progress': `${progress}%`,
  }

  /* =========================
     Render
  ========================= */

  return (
    <section
      ref={sectionRef}
      className="development-process"
      aria-labelledby="development-process-title"
    >
      <div className="development-process-container container-custom">

        {/* Section Introduction */}

        <div className="development-process-heading">
          <span
            className="section-subtitle"
            data-reveal="intro-subtitle"
          >
            {t('home.developmentProcess.subtitle')}
          </span>

          <h2
            id="development-process-title"
            data-reveal="intro-title"
          >
            {t('home.developmentProcess.titleStart')}{' '}
            <span className="development-process-title-accent">
              {t('home.developmentProcess.titleHighlight')}
            </span>
          </h2>

          <p data-reveal="intro-description">
            {t('home.developmentProcess.description')}
          </p>
        </div>

        {/* Process Timeline */}

        <div
          ref={timelineRef}
          className={[
            'development-process-timeline',
            reducedMotion ? 'is-reduced-motion' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={timelineStyle}
          role="group"
          aria-label={t(
            'home.developmentProcess.timelineLabel',
          )}
        >
          {/* Progress Track */}

          <div
            className="development-process-track"
            aria-hidden="true"
          >
            <span className="development-process-track-progress" />
          </div>

          {/* Process Steps */}

          <div className="development-process-steps">
            {steps.map((step, index) => {
              const isActive =
                !reducedMotion && index === activeStep

              const isCompleted =
                !reducedMotion && index < activeStep

              const stepClassName = [
                'development-process-step',
                isActive ? 'is-active' : '',
                isCompleted ? 'is-completed' : '',
              ]
                .filter(Boolean)
                .join(' ')

              return (
                <article
                  className={stepClassName}
                  key={step.key}
                  aria-current={isActive ? 'step' : undefined}
                >
                  {/* Step Marker */}

                  <div
                    ref={
                      index === steps.length - 1
                        ? lastStepMarkerRef
                        : undefined
                    }
                    className="development-process-step-marker"
                  >
                    <span className="development-process-step-number">
                      {step.number}
                    </span>

                    <span
                      className="development-process-step-icon"
                      aria-hidden="true"
                    >
                      <i className={`bi ${step.icon}`} />
                    </span>
                  </div>

                  {/* Step Content */}

                  <div className="development-process-step-content">
                    <h3>
                      {t(
                        `home.developmentProcess.steps.${step.key}.title`,
                      )}
                    </h3>

                    <p>
                      {t(
                        `home.developmentProcess.steps.${step.key}.description`,
                      )}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}

export default DevelopmentProcess
