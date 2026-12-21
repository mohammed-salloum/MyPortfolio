
import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import Button from '../../../ui/Button/Button'
import Modal from '../../../ui/Modal/Modal'
import ProjectDetails from '../../../features/ProjectDetails/ProjectDetails'
import { projects } from '../../../../data/projectData'

import type { Project } from '../../../../data/projectData'

import './Projects.css'

function Projects(): React.JSX.Element {
  const { t } = useTranslation()

  const sectionRef = useRef<HTMLElement>(null)

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null)

  const closeModal = useCallback(() => {
    setSelectedProject(null)
  }, [])

  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )

    const revealElements = Array.from(
      section.querySelectorAll<HTMLElement>('[data-reveal]'),
    )

    if (!revealElements.length) return

    let observer: IntersectionObserver | null = null

    /* =========================
       Motion Preference
    ========================= */

    const prefersReducedMotion = (): boolean => {
      return (
        motionQuery.matches ||
        document.documentElement.dataset.reducedMotion === 'true'
      )
    }

    /* =========================
       Observer Cleanup
    ========================= */

    const stopObserver = (): void => {
      observer?.disconnect()
      observer = null
    }

    /* =========================
       Preserve Previously
       Revealed Elements
    ========================= */

    const markPreviouslyReachedElements = (): void => {
      revealElements.forEach((element) => {
        if (element.classList.contains('is-visible')) return

        const rect = element.getBoundingClientRect()

        if (rect.top < window.innerHeight) {
          element.classList.add('is-visible')
        }
      })
    }

    /* =========================
       Track Elements Without
       Animation in Reduced Mode
    ========================= */

    const trackElementsWithoutAnimation = (): void => {
      if (!('IntersectionObserver' in window)) {
        revealElements.forEach((element) => {
          element.classList.add('is-visible')
        })

        return
      }

      const unreachedElements = revealElements.filter(
        (element) => !element.classList.contains('is-visible'),
      )

      if (!unreachedElements.length) return

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const element = entry.target as HTMLElement

            element.classList.add('is-visible')
            observer?.unobserve(element)
          })
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -30px 0px',
        },
      )

      unreachedElements.forEach((element) => {
        observer?.observe(element)
      })
    }

    /* =========================
       Start Normal Scroll Reveal
    ========================= */

    const startObserver = (): void => {
      if (!('IntersectionObserver' in window)) {
        revealElements.forEach((element) => {
          element.classList.add('is-visible')
        })

        section.classList.remove('reveal-ready')

        return
      }

      markPreviouslyReachedElements()

      const unreachedElements = revealElements.filter(
        (element) => !element.classList.contains('is-visible'),
      )

      if (!unreachedElements.length) {
        section.classList.remove('reveal-ready')
        return
      }

      section.classList.add('reveal-ready')

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const element = entry.target as HTMLElement

            element.classList.add('is-visible')
            observer?.unobserve(element)
          })
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -30px 0px',
        },
      )

      unreachedElements.forEach((element) => {
        observer?.observe(element)
      })
    }

    /* =========================
       Update Motion Preference
    ========================= */

    const updateMotionPreference = (): void => {
      stopObserver()

      if (prefersReducedMotion()) {
        section.classList.remove('reveal-ready')

        markPreviouslyReachedElements()
        trackElementsWithoutAnimation()

        return
      }

      startObserver()
    }

    /* =========================
       Initial Setup
    ========================= */

    updateMotionPreference()

    /* =========================
       System Motion Preference
    ========================= */

    motionQuery.addEventListener(
      'change',
      updateMotionPreference,
    )

    /* =========================
       Website Motion Preference
    ========================= */

    const preferenceObserver = new MutationObserver(() => {
      updateMotionPreference()
    })

    preferenceObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-reduced-motion'],
    })

    /* =========================
       Cleanup
    ========================= */

    return () => {
      stopObserver()

      motionQuery.removeEventListener(
        'change',
        updateMotionPreference,
      )

      preferenceObserver.disconnect()

      section.classList.remove('reveal-ready')
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="projects-container">
        {/* Section Heading */}

        <header className="projects-heading">
          <span className="projects-label" data-reveal="header">
            {t('home.projects.label')}
          </span>

          <h2 id="projects-title" data-reveal="header">
            {t('home.projects.title')}{' '}
            <span>{t('home.projects.titleHighlight')}</span>
          </h2>

          <p data-reveal="header">
            {t('home.projects.description')}
          </p>
        </header>

        {/* Projects Grid */}

        <div className="projects-grid">
          {projects.map((project, index) => {
            const projectTitle = t(
              `home.projects.items.${project.id}.title`,
            )

            const projectDescription = t(
              `home.projects.items.${project.id}.description`,
            )

            const projectType = t(
              `home.projects.types.${project.type}`,
            )

            return (
              <article
                className="project-card"
                key={project.id}
                data-reveal="card"
              >
                {/* Project Image */}

                <div className="project-image">
                  <img
                    src={project.image}
                    alt={t('home.projects.imageAlt', {
                      project: projectTitle,
                    })}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Project Content */}

                <div className="project-content">
                  <div className="project-heading-row">
                    <div className="project-title-row">
                      <span
                        className="project-number"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3>{projectTitle}</h3>
                    </div>

                    {/* Project Metadata */}

                    <div className="project-meta">
                      <span className="project-type">
                        {projectType}
                      </span>

                      <span className="project-year">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <p className="project-description">
                    {projectDescription}
                  </p>

                  {/* Project Actions */}

                  <div className="project-actions">
                    <Button
                      type="button"
                      className="project-details-button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={t('home.projects.detailsFor', {
                        project: projectTitle,
                      })}
                      icon={
                        <i
                          className="bi bi-info-circle"
                          aria-hidden="true"
                        />
                      }
                      iconPosition="end"
                    >
                      {t('home.projects.details')}
                    </Button>

                    <div className="project-links">
                      <Button
                        as="a"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-live-link"
                        aria-label={t('home.projects.liveDemoFor', {
                          project: projectTitle,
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

                      <Button
                        as="a"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-github-link"
                        aria-label={t('home.projects.githubFor', {
                          project: projectTitle,
                        })}
                        icon={
                          <i
                            className="bi bi-github"
                            aria-hidden="true"
                          />
                        }
                        iconPosition="start"
                      >
                        {t('home.projects.github')}
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Project Details Modal */}

      <Modal
        isOpen={selectedProject !== null}
        onClose={closeModal}
        eyebrow={t('home.projects.modalLabel')}
        title={
          selectedProject
            ? t(
                `home.projects.items.${selectedProject.id}.title`,
              )
            : ''
        }
        footer={
          selectedProject && (
            <>
              <Button
                as="a"
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-live-link"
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

              <Button
                as="a"
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link"
                icon={
                  <i
                    className="bi bi-github"
                    aria-hidden="true"
                  />
                }
                iconPosition="start"
              >
                {t('home.projects.github')}
              </Button>
            </>
          )
        }
      >
        {selectedProject && (
          <ProjectDetails project={selectedProject} />
        )}
      </Modal>
    </section>
  )
}

export default Projects