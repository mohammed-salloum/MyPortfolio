
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import Button from '../../ui/Button/Button'
import BrandWatermark from '../../branding/BrandWatermark/BrandWatermark'

import './ContactCTA.css'

function ContactCTA(): React.JSX.Element {
  const { t, i18n } = useTranslation()
  const { locale = 'en' } = useParams<{ locale: string }>()

  const isRTL = i18n.dir() === 'rtl'

  return (
    <section
      className={`contact-cta-section container-custom${isRTL ? ' is-rtl' : ''}`}
      aria-labelledby="contact-cta-title"
    >
      <div className="contact-cta-card">
        <BrandWatermark className="contact-cta-watermark" />

        <div className="contact-cta-content">
          <div className="contact-cta-main">
            <span className="contact-cta-label">
              {t('home.contactCTA.label')}
            </span>

            <h2 className="contact-cta-title" id="contact-cta-title">
              {t('home.contactCTA.title')}
            </h2>

            <p className="contact-cta-description">
              {t('home.contactCTA.description')}
            </p>
          </div>

          <div className="contact-cta-action">
            <Button
              as="link"
              to={`/${locale}/contact`}
              className="contact-cta-button"
              icon={
                <i
                  className={`bi ${isRTL ? 'bi-arrow-left' : 'bi-arrow-right'}`}
                  aria-hidden="true"
                />
              }
              iconPosition="end"
            >
              {t('home.contactCTA.button')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA