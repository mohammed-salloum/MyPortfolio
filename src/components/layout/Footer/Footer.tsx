
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Brand from '../../branding/Brand/Brand'
import Button from '../../ui/Button/Button'

import { usePreferences } from '../../../context/PreferencesContext'

import { contactMethods } from '../../../data/contactData'

import { isLocale } from '../../../constants/locales'

import './Footer.css'

/* =========================
   Footer
========================= */

function Footer(): React.JSX.Element {
  const { t } = useTranslation()

  const { locale } = useParams<{ locale: string }>()

  const { preferences } = usePreferences()

  /* =========================
     Current Locale
  ========================= */

  // Prefer the valid locale from the current route.
  const currentLocale = isLocale(locale)
    ? locale
    : preferences.locale

  // Build the localized home route for internal navigation.
  const homePath = `/${currentLocale}`

  /* =========================
     Footer Data
  ========================= */

  // Keep the copyright year automatically up to date.
  const currentYear = new Date().getFullYear()

  // External map link for the displayed location.
  const mapUrl =
    'https://www.openstreetmap.org/?mlat=34.82068&mlon=36.11773#map=14/34.82068/36.11773'

  /* =========================
     Back To Top
  ========================= */

  // Scroll to the top while respecting motion preferences.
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
     Render
  ========================= */

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">

          {/* Brand and Short Introduction */}

          <div className="footer-brand">
            <Brand href={homePath} />

            <p>{t('footer.description')}</p>
          </div>

          {/* Localized Site Navigation */}

          <div className="footer-links">
            <h3>{t('footer.quickLinks')}</h3>

            <nav aria-label={t('footer.navigationLabel')}>
              <Link to={homePath}>
                {t('navigation.home')}
              </Link>

              <Link to={`${homePath}/about`}>
                {t('navigation.about')}
              </Link>

              <Link to={`${homePath}#skills`}>
                {t('navigation.skills')}
              </Link>

              <Link to={`${homePath}#services`}>
                {t('navigation.services')}
              </Link>

              <Link to={`${homePath}#projects`}>
                {t('navigation.projects')}
              </Link>

              <Link to={`${homePath}/contact`}>
                {t('navigation.contact')}
              </Link>
            </nav>
          </div>

          {/* Location Information */}

          <div className="footer-location">
            <h3>{t('footer.location.title')}</h3>

            <p>{t('footer.location.address')}</p>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-location-link"
            >
              <span>{t('footer.location.viewMap')}</span>

              <i
                className="bi bi-arrow-up-right"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Social Media and Contact Links */}

          <div className="footer-social">
            <h3>{t('footer.letsConnect')}</h3>

            <p>{t('footer.contactDescription')}</p>

            <div className="footer-social-links">
              {contactMethods.map((method) => {
                const methodTitle = t(
                  `footer.social.${method.key}`,
                )

                return (
                  <a
                    key={method.key}
                    href={method.href}
                    target={method.external ? '_blank' : undefined}
                    rel={
                      method.external
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    aria-label={methodTitle}
                    title={methodTitle}
                  >
                    <i
                      className={`bi ${method.icon}`}
                      aria-hidden="true"
                    />
                  </a>
                )
              })}
            </div>
          </div>

        </div>

        {/* Copyright and Back-to-Top Action */}

        <div className="footer-bottom">
          <p>
            {t('footer.copyright', {
              year: currentYear,
            })}
          </p>

          <Button
            type="button"
            className="footer-back-to-top"
            onClick={handleBackToTop}
          >
            {t('footer.backToTop')}

            <i
              className="bi bi-arrow-up"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
