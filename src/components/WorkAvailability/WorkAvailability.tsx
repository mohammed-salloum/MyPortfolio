
import { useTranslation } from 'react-i18next'

import './WorkAvailability.css'

function WorkAvailability(): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <section
      className="work-availability"
      aria-labelledby="work-availability-title"
    >
      <div className="work-availability-main">
        <div className="work-availability-heading">
          <span className="work-availability-indicator">
            <span
              className="work-availability-dot"
              aria-hidden="true"
            />
            {t('contact.availability.status')}
          </span>

          <h2 id="work-availability-title">
            {t('contact.availability.title')}
          </h2>

          <p className="work-availability-description">
            {t('contact.availability.description')}
          </p>
        </div>

        <div
          className="work-availability-options"
          role="group"
          aria-label={t('contact.availability.optionsLabel')}
        >
          <div className="work-availability-option">
            <span className="work-availability-option-icon">
              <i className="bi bi-geo-alt" aria-hidden="true" />
            </span>

            <span className="work-availability-option-content">
              <span className="work-availability-option-label">
                {t('contact.availability.workMode')}
              </span>

              <span className="work-availability-tags">
                <span className="work-availability-tag">
                  {t('contact.availability.onsite')}
                </span>

                <span className="work-availability-tag">
                  {t('contact.availability.remote')}
                </span>

                <span className="work-availability-tag">
                  {t('contact.availability.hybrid')}
                </span>
              </span>
            </span>
          </div>

          <div className="work-availability-option">
            <span className="work-availability-option-icon">
              <i className="bi bi-clock" aria-hidden="true" />
            </span>

            <span className="work-availability-option-content">
              <span className="work-availability-option-label">
                {t('contact.availability.workType')}
              </span>

              <span className="work-availability-tags">
                <span className="work-availability-tag">
                  {t('contact.availability.fullTime')}
                </span>

                <span className="work-availability-tag">
                  {t('contact.availability.partTime')}
                </span>
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkAvailability
