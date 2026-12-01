
import { useTranslation } from 'react-i18next'

import './Services.css'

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

function Services(): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <section
      id="services"
      className="services-section container-custom"
      aria-labelledby="services-title"
    >
      <div className="services-header">
        <span className="services-label">
          {t('home.services.label')}
        </span>

        <h2 className="services-title" id="services-title">
          {t('home.services.title')}
        </h2>

        <p className="services-description">
          {t('home.services.description')}
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article
            className="service-item"
            key={service.key}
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
