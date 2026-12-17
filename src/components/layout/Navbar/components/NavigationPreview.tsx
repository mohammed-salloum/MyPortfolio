
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import Brand from '../../../branding/Brand/Brand'
import Button from '../../../ui/Button/Button'

import { projects } from '../../../../data/projectData'
import {
  contactEmail,
  contactMethods,
} from '../../../../data/contactData'

import './NavigationPreview.css'

/* =========================
   Types
========================= */

export type PreviewKey =
  | 'about'
  | 'skills'
  | 'services'
  | 'projects'
  | 'contact'

interface NavigationPreviewProps {
  activePreview: PreviewKey | null
}

/* =========================
   Preview Data
========================= */

const previewSkills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'React',
  'Redux Toolkit',
  'React Router',
  'REST APIs',
] as const

const previewServices = [
  { key: 'webDevelopment', icon: 'bi-code-slash' },
  { key: 'responsiveDesign', icon: 'bi-phone' },
  { key: 'interactiveInterfaces', icon: 'bi-layers' },
  { key: 'websiteDeployment', icon: 'bi-cloud-upload' },
  { key: 'portfolioDevelopment', icon: 'bi-window-stack' },
  { key: 'atsCv', icon: 'bi-file-earmark-person' },
] as const

const dentFlow = projects.find(
  (project) => project.id === 'dentflow',
)

/* =========================
   Navigation Preview
========================= */

function NavigationPreview({
  activePreview,
}: NavigationPreviewProps): React.JSX.Element {
  const { t } = useTranslation()
  const [emailCopied, setEmailCopied] = useState(false)

  useEffect(() => {
    if (!emailCopied) return

    const timeoutId = window.setTimeout(() => {
      setEmailCopied(false)
    }, 1800)

    return () => window.clearTimeout(timeoutId)
  }, [emailCopied])

  const handleCopyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(contactEmail.address)
      setEmailCopied(true)
    } catch {
      setEmailCopied(false)
    }
  }

  const renderPreviewContent = (): React.JSX.Element | null => {
    switch (activePreview) {
      case 'about':
        return (
          <div className="navbar-preview-content navbar-preview-about">
            <div className="navbar-preview-image">
              <img
                src="/images/profile.jpg"
                alt={t('home.hero.imageAlt')}
              />
            </div>

            <div className="navbar-preview-copy">
              <span className="navbar-preview-eyebrow">
                {t('navigation.about')}
              </span>

              <h3>{t('about.role')}</h3>

              <p>{t('about.summary')}</p>
            </div>

            <div className="navbar-preview-side-note">
              <Brand decorative />
            </div>
          </div>
        )

      case 'skills':
        return (
          <div className="navbar-preview-content navbar-preview-standard">
            <div className="navbar-preview-copy">
              <span className="navbar-preview-eyebrow">
                {t('navigation.skills')}
              </span>

              <h3
                aria-label={`${t('home.skills.titleStart')} ${t('home.skills.titleHighlight')}`}
              >
                {t('home.skills.titleStart')}{' '}
                <span>{t('home.skills.titleHighlight')}</span>
              </h3>

              <p>{t('home.skills.description')}</p>
            </div>

            <ul
              className="navbar-preview-skills"
              aria-label={`${t('home.skills.titleStart')} ${t('home.skills.titleHighlight')}`}
            >
              {previewSkills.map((skill) => (
                <li key={skill}>
                  <span
                    className="navbar-preview-skill-indicator"
                    aria-hidden="true"
                  />

                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        )

      case 'services':
        return (
          <div className="navbar-preview-content navbar-preview-standard navbar-preview-services-layout">
            <div className="navbar-preview-copy">
              <span className="navbar-preview-eyebrow">
                {t('navigation.services')}
              </span>

              <h3
                aria-label={`${t('home.services.titleStart')} ${t('home.services.titleHighlight')}`}
              >
                {t('home.services.titleStart')}{' '}
                <span>{t('home.services.titleHighlight')}</span>
              </h3>

              <p>{t('home.services.description')}</p>
            </div>

            <div className="navbar-preview-services">
              {previewServices.map((service) => (
                <article
                  className="navbar-preview-service"
                  key={service.key}
                >
                  <span
                    className="navbar-preview-service-icon"
                    aria-hidden="true"
                  >
                    <i className={`bi ${service.icon}`} />
                  </span>

                  <h4 className="navbar-preview-service-title">
                    {t(`home.services.items.${service.key}.title`)}
                  </h4>
                </article>
              ))}
            </div>
          </div>
        )

      case 'projects':
        return (
          <div className="navbar-preview-content navbar-preview-project">
            <div className="navbar-preview-project-image">
              {dentFlow ? (
                <img
                  src={dentFlow.image}
                  alt={t('home.projects.items.dentflow.title')}
                />
              ) : (
                <div className="navbar-preview-project-fallback">
                  <i
                    className="bi bi-window"
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>

            <div className="navbar-preview-copy">
              <span className="navbar-preview-eyebrow">
                {t('navigation.projects')}
              </span>

              <h3>
                {t('home.projects.items.dentflow.title')}
              </h3>

              <p>
                {t('home.projects.items.dentflow.description')}
              </p>

              <div className="navbar-preview-technologies">
                {dentFlow?.technologies.slice(0, 3).map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="navbar-preview-project-links">
                {dentFlow?.liveUrl && (
                  <Button
                    as="a"
                    href={dentFlow.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-preview-project-link navbar-preview-project-link-primary"
                    aria-label={t('home.projects.liveDemoFor', {
                      project: t('home.projects.items.dentflow.title'),
                    })}
                    icon={
                      <i
                        className="bi bi-box-arrow-up-right directional-arrow directional-arrow-diagonal is-interactive"
                        aria-hidden="true"
                      />
                    }
                    iconPosition="end"
                  >
                    {t('home.projects.liveDemo')}
                  </Button>
                )}

                {dentFlow?.githubUrl && (
                  <a
                    href={dentFlow.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-preview-project-link"
                  >
                    <i className="bi bi-github" aria-hidden="true" />
                    <span>{t('home.projects.github')}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )

      case 'contact':
        return (
          <div className="navbar-preview-content navbar-preview-contact">
            <div className="navbar-preview-copy">
              <span className="navbar-preview-eyebrow">
                {t('navigation.contact')}
              </span>

              <h3>{t('contact.availability.title')}</h3>

              <div
                className="navbar-preview-work-preferences"
                role="group"
                aria-label={t('contact.availability.optionsLabel')}
              >
                <div className="navbar-preview-work-group">
                  <i
                    className="bi bi-check-circle"
                    aria-hidden="true"
                  />

                  <span>
                    {t('contact.availability.status')}
                  </span>
                </div>

                <div className="navbar-preview-work-group">
                  <i
                    className="bi bi-geo-alt"
                    aria-hidden="true"
                  />

                  <ul>
                    <li>{t('contact.availability.onsite')}</li>
                    <li>{t('contact.availability.remote')}</li>
                    <li>{t('contact.availability.hybrid')}</li>
                  </ul>
                </div>

                <div className="navbar-preview-work-group">
                  <i
                    className="bi bi-briefcase"
                    aria-hidden="true"
                  />

                  <ul>
                    <li>{t('contact.availability.fullTime')}</li>
                    <li>{t('contact.availability.partTime')}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="navbar-preview-contact-details">
              <div className="navbar-preview-contact-actions">
                <div className="navbar-preview-email-group">
                  <i
                    className="bi bi-envelope navbar-preview-email-icon"
                    aria-hidden="true"
                  />

                  <a
                    href={contactEmail.gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-preview-email"
                  >
                    <span>{contactEmail.address}</span>
                  </a>

                  <button
                    type="button"
                    className={`navbar-preview-email-copy ${emailCopied ? 'is-copied' : ''}`}
                    onClick={handleCopyEmail}
                    aria-label={
                      emailCopied
                        ? t('contact.emailCopied')
                        : t('contact.copyEmail')
                    }
                    aria-live="polite"
                    data-tooltip={t('contact.copyEmail')}
                  >
                    <i
                      className={`bi ${emailCopied ? 'bi-check2' : 'bi-copy'}`}
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href={contactEmail.gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-preview-email-arrow-link"
                    aria-label={t('contact.email')}
                  >
                    <i
                      className="bi bi-box-arrow-up-right navbar-preview-email-arrow directional-arrow directional-arrow-diagonal is-interactive"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <div className="navbar-preview-socials">
                  {contactMethods.map((method) => {
                    const methodTitle = t(`footer.social.${method.key}`)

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
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div
      className={`site-navbar-preview ${activePreview ? 'active' : ''}`}
      aria-hidden={!activePreview}
      inert={!activePreview}
    >
      <div className="site-navbar-preview-container">
        {renderPreviewContent()}
      </div>
    </div>
  )
}

export default NavigationPreview