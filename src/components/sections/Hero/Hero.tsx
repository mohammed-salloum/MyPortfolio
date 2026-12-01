
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Button from '../../ui/Button/Button'

import './Hero.css'

/* =========================
   Hero Section
========================= */

function Hero(): React.JSX.Element {
  const { t } = useTranslation()

  const { locale = 'en' } = useParams<{
    locale: string
  }>()

  return (
    <section
      id="hero"
      className="hero container-custom"
      aria-labelledby="hero-title"
    >
      {/* =========================
          Hero Content
      ========================= */}

      <div className="hero-content">
        {/* Introduction */}

        <span className="hero-greeting">
          {t('home.hero.greeting')}
        </span>

        <h1
          id="hero-title"
          className="hero-title"
        >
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

        {/* Professional Introduction */}

        <p className="hero-description">
          {t('home.hero.description')}
        </p>

        {/* Primary Actions */}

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

      {/* =========================
          Profile Image
      ========================= */}

      <div className="hero-image-wrapper">
        <div className="hero-image">
          <img
            src="/images/profile.jpg"
            alt={t('home.hero.imageAlt')}
            width={600}
            height={600}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
