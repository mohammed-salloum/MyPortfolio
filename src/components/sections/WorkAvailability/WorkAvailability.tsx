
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

        {/* Availability Status and Introduction */}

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

        {/* Work Preferences */}

        <div
          className="work-availability-options"
          role="group"
          aria-label={t('contact.availability.optionsLabel')}
        >
          {/* Work Location */}

          <div className="work-availability-option">
            <span
              className="work-availability-option-icon"
              aria-hidden="true"
            >
              <i className="bi bi-geo-alt" />
            </span>

            <div className="work-availability-option-content">
              <span className="work-availability-option-label">
                {t('contact.availability.workMode')}
              </span>

              <ul className="work-availability-tags">
                <li className="work-availability-tag">
                  {t('contact.availability.onsite')}
                </li>

                <li className="work-availability-tag">
                  {t('contact.availability.remote')}
                </li>

                <li className="work-availability-tag">
                  {t('contact.availability.hybrid')}
                </li>
              </ul>
            </div>
          </div>

          {/* Employment Type */}

          <div className="work-availability-option">
            <span
              className="work-availability-option-icon"
              aria-hidden="true"
            >
              <i className="bi bi-clock" />
            </span>

            <div className="work-availability-option-content">
              <span className="work-availability-option-label">
                {t('contact.availability.workType')}
              </span>

              <ul className="work-availability-tags">
                <li className="work-availability-tag">
                  {t('contact.availability.fullTime')}
                </li>

                <li className="work-availability-tag">
                  {t('contact.availability.partTime')}
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default WorkAvailability
