
import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'

import Button from '../../components/Button/Button'
import Modal from '../../components/Modal/Modal'
import ProjectDetails from '../ProjectDetails/ProjectDetails'
import { projects } from '../../data/projectData'

import type { Project } from '../../data/projectData'

import './Projects.css'

function Projects(): React.JSX.Element {
  const { t } = useTranslation()

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null)

  const closeModal = useCallback(() => {
    setSelectedProject(null)
  }, [])

  return (
    <section
      className="projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="projects-container">

        {/* Section Heading */}

        <header className="projects-heading">
          <span className="projects-label">
            {t('home.projects.label')}
          </span>

          <h2 id="projects-title">
            {t('home.projects.title')}{' '}
            <span>
              {t('home.projects.titleHighlight')}
            </span>
          </h2>

          <p>
            {t('home.projects.description')}
          </p>
        </header>

        {/* Projects Grid */}

        <div className="projects-grid">
          {projects.map((project, index) => {
            const projectTitle = t(
              `home.projects.items.${project.id}.title`,
            )

            return (
              <article
                className="project-card"
                key={project.id}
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

                  {/* Project Title & Status */}

                  <div className="project-heading-row">
                    <div className="project-title-row">
                      <span
                        className="project-number"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3>
                        {projectTitle}
                      </h3>
                    </div>

                    <span className="project-status">
                      <span
                        className="project-status-dot"
                        aria-hidden="true"
                      />

                      {t(
                        `home.projects.statuses.${project.status}`,
                      )}
                    </span>
                  </div>

                  {/* Project Description */}

                  <p className="project-description">
                    {t(
                      `home.projects.items.${project.id}.description`,
                    )}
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
                        <i className="bi bi-arrow-up-right" />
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
                          <i className="bi bi-box-arrow-up-right" />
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
                          <i className="bi bi-github" />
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
                  <i className="bi bi-box-arrow-up-right" />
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
                  <i className="bi bi-github" />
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
