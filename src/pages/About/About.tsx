
import { useTranslation } from 'react-i18next'

import Brand from '../../components/branding/Brand/Brand'

import './About.css'

/* =========================
   Professional Experience
========================= */

const experiences = [
  { key: 'freelance', icon: 'bi-code-slash' },
  { key: 'solar', icon: 'bi-sun' },
  { key: 'itSupport', icon: 'bi-pc-display' },
  { key: 'accountant', icon: 'bi-calculator' },
  { key: 'service', icon: 'bi-building' },
] as const

/* =========================
   Soft Skills
========================= */

const softSkills = [
  { key: 'problemSolving', icon: 'bi-lightbulb' },
  { key: 'teamwork', icon: 'bi-people' },
  { key: 'timeManagement', icon: 'bi-clock-history' },
  { key: 'adaptability', icon: 'bi-arrow-repeat' },
  { key: 'attentionToDetail', icon: 'bi-bullseye' },
  { key: 'initiative', icon: 'bi-rocket-takeoff' },
  { key: 'creativeThinking', icon: 'bi-palette' },
  { key: 'organization', icon: 'bi-list-check' },
] as const

/* =========================
   Languages
========================= */

const languages = [
  { key: 'arabic', code: 'AR' },
  { key: 'english', code: 'EN' },
  { key: 'german', code: 'DE' },
] as const

/* =========================
   About Page
========================= */

function About(): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <main className="about-page">
      {/* Introduction */}

      <section className="about-intro">
        <div className="about-container about-intro-container">
          <div className="about-intro-content">
            <span className="about-section-label">
              {t('about.pageLabel')}
            </span>

            <h1>
              {t('about.title')}
              <span>{t('about.titleHighlight')}</span>
            </h1>

            <h2 className="about-role">
              <span className="about-role-icon">
                <i className="bi bi-code-slash" aria-hidden="true" />
              </span>
              {t('about.role')}
            </h2>

            <p className="about-intro-description">
              {t('about.summary')}
            </p>
          </div>

          <div className="about-profile">
            <div className="about-profile-decoration" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="about-profile-image">
              <img
                src="/images/profile.jpg"
                alt={t('about.profileImageAlt')}
                loading="eager"
                decoding="async"
              />
            </div>

            <div
              className="about-profile-brand"
              aria-hidden="true"
              inert
            >
              <Brand decorative />
            </div>
          </div>
        </div>
      </section>

      {/* Education */}

      <section
        className="about-section"
        aria-labelledby="about-education-title"
      >
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-section-label">
              {t('about.education.label')}
            </span>

            <div className="about-heading-title">
              <span className="about-heading-icon">
                <i className="bi bi-mortarboard" aria-hidden="true" />
              </span>

              <h2 id="about-education-title">
                {t('about.education.title')}
              </h2>
            </div>
          </div>

          <article className="about-education-card">
            <div className="about-education-header">
              <div className="about-education-icon">
                <i className="bi bi-mortarboard" aria-hidden="true" />
              </div>

              <div className="about-education-info">
                <h3>{t('about.education.degree')}</h3>
                <p>{t('about.education.university')}</p>

                <span className="about-education-period">
                  <i className="bi bi-calendar3" aria-hidden="true" />
                  {t('about.education.period')}
                </span>
              </div>
            </div>

            <div className="about-education-details">
              <div className="about-specialization">
                <span>
                  {t('about.education.specializationLabel')}
                </span>

                <strong>
                  {t('about.education.specialization')}
                </strong>
              </div>

              <a
                href="https://www.svuonline.org/ar"
                target="_blank"
                rel="noopener noreferrer"
                className="about-university-link"
              >
                <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                {t('about.education.visitUniversity')}
              </a>
            </div>

            <div className="about-certificates">
              <div className="about-subsection-heading">
                <i className="bi bi-patch-check" aria-hidden="true" />
                <h4>{t('about.education.certificatesTitle')}</h4>
              </div>

              <div className="about-certificate-grid">
                <a
                  href="/images/certificate-original.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-certificate-item"
                  aria-label={`${t('about.education.originalCertificate')} — ${t('about.education.viewCertificate')}`}
                >
                  <span className="about-certificate-icon">
                    <i className="bi bi-image" aria-hidden="true" />
                  </span>

                  <span className="about-certificate-text">
                    <strong>
                      {t('about.education.originalCertificate')}
                    </strong>

                    <small>
                      {t('about.education.viewCertificate')}
                    </small>
                  </span>

                  <i
                    className="bi bi-arrow-up-right about-certificate-arrow"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="/documents/graduation-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-certificate-item"
                  aria-label={`${t('about.education.graduationDocument')} — ${t('about.education.viewCertificate')}`}
                >
                  <span className="about-certificate-icon pdf-icon">
                    <i className="bi bi-file-earmark-pdf" aria-hidden="true" />
                  </span>

                  <span className="about-certificate-text">
                    <strong>
                      {t('about.education.graduationDocument')}
                    </strong>

                    <small>
                      {t('about.education.viewCertificate')}
                    </small>
                  </span>

                  <i
                    className="bi bi-arrow-up-right about-certificate-arrow"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Professional Experience */}

      <section
        className="about-section about-experience-section"
        aria-labelledby="about-experience-title"
      >
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-section-label">
              {t('about.experience.label')}
            </span>

            <div className="about-heading-title">
              <span className="about-heading-icon">
                <i className="bi bi-briefcase" aria-hidden="true" />
              </span>

              <h2 id="about-experience-title">
                {t('about.experience.title')}
              </h2>
            </div>
          </div>

          <div className="about-timeline">
            {experiences.map((experience, index) => (
              <article
                className="about-timeline-item"
                key={experience.key}
              >
                <div className="about-timeline-side">
                  <span
                    className="about-timeline-number"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="about-timeline-marker">
                    <i
                      className={`bi ${experience.icon}`}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="about-timeline-content">
                  <div className="about-timeline-header">
                    <div className="about-timeline-title">
                      <h3>
                        {t(
                          `about.experience.items.${experience.key}.role`
                        )}
                      </h3>

                      <span className="about-company">
                        <i className="bi bi-building" aria-hidden="true" />
                        {t(
                          `about.experience.items.${experience.key}.company`
                        )}
                      </span>
                    </div>

                    <span className="about-period">
                      <i className="bi bi-calendar3" aria-hidden="true" />
                      {t(
                        `about.experience.items.${experience.key}.period`
                      )}
                    </span>
                  </div>

                  <p>
                    {t(
                      `about.experience.items.${experience.key}.description`
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Languages and Soft Skills */}

      <section className="about-section">
        <div className="about-container about-details-grid">
          {/* Languages */}

          <article className="about-details-card about-details-card--languages">
            <div className="about-section-heading">
              <span className="about-section-label">
                {t('about.languages.label')}
              </span>

              <div className="about-heading-title">
                <span className="about-heading-icon">
                  <i className="bi bi-translate" aria-hidden="true" />
                </span>

                <h2>{t('about.languages.title')}</h2>
              </div>
            </div>

            <div className="about-language-list">
              {languages.map((language) => (
                <div
                  className="about-language"
                  key={language.key}
                >
                  <span className="about-language-code">
                    {language.code}
                  </span>

                  <div className="about-language-content">
                    <div className="about-language-info">
                      <strong>
                        {t(
                          `about.languages.items.${language.key}.name`
                        )}
                      </strong>

                      <span>
                        {t(
                          `about.languages.items.${language.key}.level`
                        )}
                      </span>
                    </div>

                    {language.key !== 'arabic' && (
                      <p>
                        {t(
                          `about.languages.items.${language.key}.note`
                        )}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Soft Skills */}

          <article className="about-details-card about-details-card--soft-skills">
            <div className="about-section-heading">
              <span className="about-section-label">
                {t('about.softSkills.label')}
              </span>

              <div className="about-heading-title">
                <span className="about-heading-icon">
                  <i className="bi bi-stars" aria-hidden="true" />
                </span>

                <h2>{t('about.softSkills.title')}</h2>
              </div>
            </div>

            <div className="about-soft-skills">
              {softSkills.map((skill) => (
                <div
                  className="about-soft-skill"
                  key={skill.key}
                >
                  <span className="about-soft-skill-icon">
                    <i
                      className={`bi ${skill.icon}`}
                      aria-hidden="true"
                    />
                  </span>

                  <span className="about-soft-skill-text">
                    {t(`about.softSkills.items.${skill.key}`)}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}

export default About
