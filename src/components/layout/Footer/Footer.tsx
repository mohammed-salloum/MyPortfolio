
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Brand from '../../branding/Brand/Brand'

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

  // Build the localized home route with a trailing slash.
  const homePath = `/${currentLocale}/`

  /* =========================
     Footer Data
  ========================= */

  // Keep the copyright year automatically up to date.
  const currentYear = new Date().getFullYear()

  // External map link for the displayed location.
  const mapUrl =
    'https://www.openstreetmap.org/?mlat=34.82068&mlon=36.11773#map=14/34.82068/36.11773'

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

              <Link to={`${homePath}about`}>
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

              <Link to={`${homePath}contact`}>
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
                className="bi bi-box-arrow-up-right directional-arrow directional-arrow-diagonal is-interactive"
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
                    data-tooltip={methodTitle}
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

        {/* Copyright and Developer Credit */}

        <div className="footer-bottom">
          <p>
            {t('footer.copyright', {
              year: currentYear,
            })}
          </p>

          <p className="footer-credit">
            {t('footer.credit')}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
