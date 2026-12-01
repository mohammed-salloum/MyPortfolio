import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Button from '../../ui/Button/Button'

import './AboutPreview.css'

/* =========================
   Types
========================= */

const principles = [
  {
    key: 'userFirst',
    icon: 'bi-people',
    number: '01',
  },
  {
    key: 'cleanSimple',
    icon: 'bi-layers',
    number: '02',
  },
  {
    key: 'builtToLast',
    icon: 'bi-graph-up-arrow',
    number: '03',
  },
] as const

/* =========================
   About Preview
========================= */

function AboutPreview(): React.JSX.Element {
  const { t, i18n } = useTranslation()

  const { locale = 'en' } = useParams<{
    locale: string
  }>()

  const isRTL = i18n.dir() === 'rtl'

  return (
    <section
      className="about-preview"
      id="about"
      aria-labelledby="about-preview-title"
    >
      <div className="about-preview-container">

        {/* Main Introduction */}

        <div className="about-preview-intro">

          {/* About Content */}

          <div className="about-preview-content">
            <span className="section-subtitle">
              {t('home.aboutPreview.subtitle')}
            </span>

            <h2 id="about-preview-title">
              {t('home.aboutPreview.title')}
              <span>
                {t('home.aboutPreview.titleHighlight')}
              </span>
            </h2>

            <p>
              {t('home.aboutPreview.description')}
            </p>

            <Button
              as="link"
              to={`/${locale}/about`}
              className="about-preview-button"
              icon={
                <span aria-hidden="true">
                  {isRTL ? '←' : '→'}
                </span>
              }
              iconPosition="end"
            >
              {t('home.aboutPreview.button')}
            </Button>
          </div>

          {/* Development Philosophy */}

          <div className="about-preview-approach">
            <div className="about-preview-approach-header">
              <span className="about-preview-approach-label">
                {t('home.aboutPreview.approachLabel')}
              </span>

              <span
                className="about-preview-approach-icon"
                aria-hidden="true"
              >
                {'</>'}
              </span>
            </div>

            <h3>
              {t('home.aboutPreview.cardTitle')}
            </h3>

            <p>
              {t('home.aboutPreview.cardDescription')}
            </p>
          </div>

        </div>

        {/* Principles */}

        <div className="about-preview-principles">
          {principles.map((principle) => (
            <article
              className="about-preview-principle"
              key={principle.key}
            >
              <div className="about-preview-principle-top">
                <span
                  className="about-preview-principle-icon"
                  aria-hidden="true"
                >
                  <i className={`bi ${principle.icon}`} />
                </span>

                <span className="about-preview-principle-number">
                  {principle.number}
                </span>
              </div>

              <h4>
                {t(
                  `home.aboutPreview.principles.${principle.key}.title`,
                )}
              </h4>

              <p>
                {t(
                  `home.aboutPreview.principles.${principle.key}.description`,
                )}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default AboutPreview