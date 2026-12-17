
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { contactEmail, contactMethods } from '../../data/contactData'
import WorkAvailability from '../../components/sections/Contact/WorkAvailability/WorkAvailability'
import ContactForm from '../../components/sections/Contact/ContactForm/ContactForm'

import './Contact.css'

function Contact(): React.JSX.Element {
  const { t } = useTranslation()

  const pageRef = useRef<HTMLElement>(null)

  const [emailCopied, setEmailCopied] = useState(false)

  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  )

  // Exclude email and Facebook from the social links section.
  const socialMethods = contactMethods.filter(
    (method) =>
      method.key !== 'email' &&
      method.key !== 'facebook',
  )

  /* =========================
     Copy Email
  ========================= */

  const handleCopyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(contactEmail.address)

      setEmailCopied(true)

      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current)
      }

      copyTimeoutRef.current = setTimeout(() => {
        setEmailCopied(false)
        copyTimeoutRef.current = null
      }, 2000)
    } catch {
      setEmailCopied(false)
    }
  }

  /* =========================
     Clear Copy Timeout
  ========================= */

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current)
      }
    }
  }, [])

  /* =========================
     Scroll Reveal
  ========================= */

  useEffect(() => {
    const page = pageRef.current

    if (!page) return

    const revealElements = Array.from(
      page.querySelectorAll<HTMLElement>(
        '.contact-reveal',
      ),
    )

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    let observer: IntersectionObserver | null = null
    let mutationObserver: MutationObserver | null = null

    const isReducedMotion = (): boolean =>
      motionQuery.matches ||
      document.documentElement.dataset.reducedMotion === 'true'

    const showAllElements = (): void => {
      revealElements.forEach((element) => {
        element.classList.add('is-visible')
      })
    }

    const startObserver = (): void => {
      observer?.disconnect()
      observer = null

      // Keep elements that have already reached the viewport visible.
      revealElements.forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) {
          element.classList.add('is-visible')
        }
      })

      if (isReducedMotion()) {
        showAllElements()
        page.classList.remove('reveal-ready')
        return
      }

      if (!('IntersectionObserver' in window)) {
        showAllElements()
        page.classList.remove('reveal-ready')
        return
      }

      page.classList.add('reveal-ready')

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
        if (!element.classList.contains('is-visible')) {
          observer?.observe(element)
        }
      })
    }

    const updateMotionPreference = (): void => {
      if (isReducedMotion()) {
        showAllElements()
        page.classList.remove('reveal-ready')
        observer?.disconnect()
        observer = null
        return
      }

      startObserver()
    }

    startObserver()

    motionQuery.addEventListener(
      'change',
      updateMotionPreference,
    )

    mutationObserver = new MutationObserver(
      updateMotionPreference,
    )

    mutationObserver.observe(
      document.documentElement,
      {
        attributes: true,
        attributeFilter: ['data-reduced-motion'],
      },
    )

    return () => {
      observer?.disconnect()
      mutationObserver?.disconnect()

      motionQuery.removeEventListener(
        'change',
        updateMotionPreference,
      )

      page.classList.remove('reveal-ready')

      revealElements.forEach((element) => {
        element.classList.remove('is-visible')
      })
    }
  }, [])

  return (
    <main
      ref={pageRef}
      className="contact-page"
    >
      <div className="contact-container container-custom">

        {/* Page Introduction */}

        <header className="contact-header contact-reveal">
          <span className="contact-eyebrow">
            {t('contact.label')}
          </span>

          <div className="contact-header-content">
            <h1 className="contact-title">
              {t('contact.title')}
            </h1>

            <p className="contact-description">
              {t('contact.description')}
            </p>
          </div>
        </header>

        {/* Work Availability */}

        <WorkAvailability />

        {/* Direct Email Contact */}

        <section
          className="contact-email-section contact-reveal"
          aria-labelledby="contact-email-title"
        >
          <div className="contact-email-heading">
            <span className="contact-section-kicker">
              01 / {t('contact.emailSectionLabel')}
            </span>

            <h2 id="contact-email-title">
              {t('contact.emailLabel')}
            </h2>

            <p>{t('contact.infoDescription')}</p>
          </div>

          <div className="contact-email-link">

            {/* Copy Email Address */}

            <button
              type="button"
              className="contact-email-address"
              onClick={handleCopyEmail}
              aria-label={
                emailCopied
                  ? t('contact.emailCopied')
                  : t('contact.copyEmail')
              }
            >
              <span className="contact-email-text">
                {contactEmail.address}
              </span>

              <span
                className="contact-email-copy-wrapper"
                data-tooltip={t('contact.copyEmail')}
              >
                <span
                  className={`contact-email-copy-icon ${
                    emailCopied ? 'is-copied' : ''
                  }`}
                  aria-hidden="true"
                >
                  <i
                    className={`bi ${
                      emailCopied ? 'bi-check2' : 'bi-copy'
                    }`}
                  />
                </span>
              </span>
            </button>

            {/* Open Gmail */}

            <a
              href={contactEmail.gmailHref}
              className="contact-email-action"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t('contact.emailAction')}</span>

              <i
                className="bi bi-box-arrow-up-right directional-arrow directional-arrow-diagonal is-interactive"
                aria-hidden="true"
              />
            </a>

            {/* Visible Copy Feedback */}

            <span
              className={`contact-email-feedback ${
                emailCopied ? 'is-visible' : ''
              }`}
              aria-live="polite"
              role="status"
            >
              {emailCopied ? t('contact.emailCopied') : ''}
            </span>

          </div>
        </section>

        {/* Contact Form */}

        <ContactForm />

        {/* Social Media Links */}

        <section
          className="contact-social-section contact-reveal"
          aria-labelledby="contact-social-title"
        >
          <div className="contact-section-header">
            <div>
              <span className="contact-section-kicker">
                03 / {t('contact.socialSectionLabel')}
              </span>

              <h2 id="contact-social-title">
                {t('contact.socialTitle')}
              </h2>
            </div>
          </div>

          <div className="contact-social-grid">
            {socialMethods.map((method) => {
              const methodTitle = t(
                `footer.social.${method.key}`,
              )

              return (
                <a
                  key={method.key}
                  href={method.href}
                  className="contact-social-card"
                  target={method.external ? '_blank' : undefined}
                  rel={
                    method.external
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  aria-label={methodTitle}
                >
                  <span className="contact-social-icon">
                    <i
                      className={`bi ${method.icon}`}
                      aria-hidden="true"
                    />
                  </span>

                  <span className="contact-social-name">
                    {methodTitle}
                  </span>

                  <i
                    className="bi bi-box-arrow-up-right contact-social-arrow directional-arrow directional-arrow-diagonal is-interactive"
                    aria-hidden="true"
                  />
                </a>
              )
            })}
          </div>
        </section>

      </div>
    </main>
  )
}

export default Contact