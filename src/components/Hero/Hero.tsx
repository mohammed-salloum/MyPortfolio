import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Button from '../Button/Button'

import './Hero.css'

function Hero(): React.JSX.Element {
  const { t } = useTranslation()

  const { locale = 'en' } = useParams<{
    locale: string
  }>()

  return (
    <section
      id="hero"
      className="hero container-custom"
    >
      {/* Hero Content */}

      <div className="hero-content">
        <span className="hero-greeting">
          {t('home.hero.greeting')}
        </span>

        <h1 className="hero-title">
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

        <p className="hero-description">
          {t('home.hero.description')}
        </p>

        {/* Hero Buttons */}

        <div className="hero-actions">
          <Button
            as="link"
            to={`/${locale}#projects`}
            className="hero-btn"
          >
            {t('home.hero.viewWork')}
          </Button>

          <Button
            as="a"
            href="/documents/Mohammed-Salloum-CV.pdf"
            download="Mohammed-Salloum-CV.pdf"
            className="hero-btn-outline"
            icon={<i className="bi bi-download" />}
          >
            {t('home.hero.downloadCV')}
          </Button>

          <Button
            as="link"
            to={`/${locale}/contact`}
            className="hero-btn-outline"
          >
            {t('home.hero.contact')}
          </Button>
        </div>
      </div>

      {/* Hero Image */}

      <div className="hero-image-wrapper">
        <div className="hero-image">
          <img
            src="/images/profile.jpg"
            alt={t('home.hero.imageAlt')}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero