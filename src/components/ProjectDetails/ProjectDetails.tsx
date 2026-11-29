
import { useTranslation } from 'react-i18next'

import type { Project } from '../../data/projectData'

import './ProjectDetails.css'

interface ProjectDetailsProps {
  project: Project
}

function ProjectDetails({
  project,
}: ProjectDetailsProps): React.JSX.Element {
  const { t } = useTranslation()

  const projectTitle = t(
    `home.projects.items.${project.id}.title`,
  )

  return (
    <div className="project-details">

      {/* Project Image */}

      <div className="project-details-image">
        <img
          src={project.image}
          alt={t('home.projects.imageAlt', {
            project: projectTitle,
          })}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Project Meta */}

      <div className="project-details-meta">
        <span className="project-details-category">
          <i
            className="bi bi-grid-1x2"
            aria-hidden="true"
          />

          {t(
            `home.projects.categories.${project.category}`,
          )}
        </span>

        <span className="project-details-status">
          <span
            className="project-details-status-dot"
            aria-hidden="true"
          />

          {t(
            `home.projects.statuses.${project.status}`,
          )}
        </span>
      </div>

      {/* Overview */}

      <section className="project-details-section">
        <h3>
          {t('home.projects.overview')}
        </h3>

        <p>
          {t(
            `home.projects.items.${project.id}.description`,
          )}
        </p>
      </section>

      {/* Highlights */}

      <section className="project-details-section">
        <h3>
          {t('home.projects.highlights')}
        </h3>

        <ul className="project-details-highlights">
          {Array.from({
            length: project.highlightsCount,
          }).map((_, index) => (
            <li key={index}>
              <i
                className="bi bi-check2-circle"
                aria-hidden="true"
              />

              <span>
                {t(
                  `home.projects.items.${project.id}.highlights.${index}`,
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Technologies */}

      <section className="project-details-section">
        <h3>
          {t('home.projects.technologies')}
        </h3>

        <div
          className="project-details-technologies"
          role="list"
          aria-label={t('home.projects.technologies')}
        >
          {project.technologies.map((technology) => (
            <span
              key={technology}
              role="listitem"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

    </div>
  )
}

export default ProjectDetails
