
import { useTranslation } from 'react-i18next'

import { contactEmail, contactMethods } from '../../data/contactData'
import WorkAvailability from '../../components/sections/WorkAvailability/WorkAvailability'

import './Contact.css'

function Contact(): React.JSX.Element {
  const { t } = useTranslation()

  // Exclude email and Facebook from the social links section.
  const socialMethods = contactMethods.filter(
    (method) =>
      method.key !== 'email' &&
      method.key !== 'facebook',
  )

  return (
    <main className="contact-page">
      <div className="contact-container">

        {/* Page Introduction */}

        <header className="contact-header">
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
          className="contact-email-section"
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

          <a
            href={contactEmail.href}
            className="contact-email-link"
            aria-label={`${t('contact.emailAction')}: ${contactEmail.address}`}
          >
            <span className="contact-email-address">
              {contactEmail.address}
            </span>

            <span className="contact-email-action">
              <span>{t('contact.emailAction')}</span>

              <i
                className="bi bi-arrow-up-right"
                aria-hidden="true"
              />
            </span>
          </a>
        </section>

        {/* Social Media Links */}

        <section
          className="contact-social-section"
          aria-labelledby="contact-social-title"
        >
          <div className="contact-section-header">
            <div>
              <span className="contact-section-kicker">
                02 / {t('contact.socialSectionLabel')}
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
                  title={methodTitle}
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
                    className="bi bi-arrow-up-right contact-social-arrow"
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