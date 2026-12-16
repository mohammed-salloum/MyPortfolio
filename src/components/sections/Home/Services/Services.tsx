
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import './Services.css'

/* =========================
   Services Data
========================= */

const services = [
  {
    key: 'webDevelopment',
    icon: 'bi-code-slash',
    number: '01',
  },
  {
    key: 'responsiveDesign',
    icon: 'bi-phone',
    number: '02',
  },
  {
    key: 'interactiveInterfaces',
    icon: 'bi-layers',
    number: '03',
  },
  {
    key: 'websiteDeployment',
    icon: 'bi-cloud-upload',
    number: '04',
  },
  {
    key: 'portfolioDevelopment',
    icon: 'bi-window-stack',
    number: '05',
  },
  {
    key: 'atsCv',
    icon: 'bi-file-earmark-person',
    number: '06',
  },
]

/* =========================
   Component
========================= */

function Services(): React.JSX.Element {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    const revealElements = Array.from(
      section.querySelectorAll<HTMLElement>('[data-reveal]'),
    )

    if (!revealElements.length) return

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
       Reveal All Elements
       Without IntersectionObserver
    ========================= */

    const revealAllElements = (): void => {
      revealElements.forEach((element) => {
        element.classList.add('is-visible')
      })
    }

    /* =========================
       Preserve Previously
       Revealed Elements
    ========================= */

    const markPreviouslyReachedElements = (): void => {
      revealElements.forEach((element) => {
        if (element.classList.contains('is-visible')) return

        const rect = element.getBoundingClientRect()

        if (rect.top < window.innerHeight) {
          element.classList.add('is-visible')
        }
      })
    }

    /* =========================
       Track Elements Without
       Animation in Reduced Mode
    ========================= */

    const trackElementsWithoutAnimation = (): void => {
      if (!('IntersectionObserver' in window)) {
        revealAllElements()
        return
      }

      const unreachedElements = revealElements.filter(
        (element) => !element.classList.contains('is-visible'),
      )

      if (!unreachedElements.length) return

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
          threshold: 0.12,
          rootMargin: '0px 0px -30px 0px',
        },
      )

      unreachedElements.forEach((element) => {
        observer?.observe(element)
      })
    }

    /* =========================
       Start Normal Scroll Reveal
    ========================= */

    const startObserver = (): void => {
      if (!('IntersectionObserver' in window)) {
        section.classList.remove('reveal-ready')
        revealAllElements()
        return
      }

      const unreachedElements = revealElements.filter(
        (element) => !element.classList.contains('is-visible'),
      )

      if (!unreachedElements.length) return

      section.classList.add('reveal-ready')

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
          threshold: 0.12,
          rootMargin: '0px 0px -30px 0px',
        },
      )

      unreachedElements.forEach((element) => {
        observer?.observe(element)
      })
    }

    /* =========================
       Update Motion Preference
    ========================= */

    const updateMotionPreference = (): void => {
      stopObserver()

      if (prefersReducedMotion()) {
        section.classList.remove('reveal-ready')

        markPreviouslyReachedElements()
        trackElementsWithoutAnimation()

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

  return (
    <section
      ref={sectionRef}
      id="services"
      className="services-section container-custom"
      aria-labelledby="services-title"
    >
      <div className="services-header">
        <span className="services-label" data-reveal="header">
          {t('home.services.label')}
        </span>

        <h2
          className="services-title"
          id="services-title"
          data-reveal="header"
        >
          {t('home.services.titleStart')}{' '}
          <span>
            {t('home.services.titleHighlight')}
          </span>
        </h2>

        <p
          className="services-description"
          data-reveal="header"
        >
          {t('home.services.description')}
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article
            className="service-item"
            key={service.key}
            data-reveal="card"
          >
            <div className="service-top">
              <span
                className="service-number"
                aria-hidden="true"
              >
                {service.number}
              </span>

              <span className="service-icon" aria-hidden="true">
                <i className={`bi ${service.icon}`} />
              </span>
            </div>

            <div className="service-content">
              <h3 className="service-title">
                {t(`home.services.items.${service.key}.title`)}
              </h3>

              <p className="service-description">
                {t(`home.services.items.${service.key}.description`)}
              </p>
            </div>

            <span className="service-line" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
