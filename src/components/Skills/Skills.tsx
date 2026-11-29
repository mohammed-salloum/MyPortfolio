
import type { ElementType } from 'react'

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiReact,
  SiRedux,
  SiReactrouter,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiMysql,
  SiSqlite,
  SiGit,
  SiGithub,
  SiNpm,
  SiVite,
  SiFirebase,
  SiGithubactions,
  SiFigma,
} from '@icons-pack/react-simple-icons'

import {
  FiMonitor,
  FiGlobe,
  FiServer,
  FiDatabase,
  FiLayers,
  FiGitBranch,
  FiCode,
  FiBox,
  FiTool,
} from 'react-icons/fi'

import { useTranslation } from 'react-i18next'

import './Skills.css'

/* =========================
   Types
========================= */

type Skill = {
  name: string
  icon: ElementType
}

type SkillCategory = {
  key: string
  icon: ElementType
  skills: Skill[]
  className: string
  number: string
}

/* =========================
   Skills Data
========================= */

const skillCategories: SkillCategory[] = [
  {
    key: 'frontend',
    icon: FiMonitor,
    className: 'skills-card--frontend',
    number: '01',
    skills: [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
      { name: 'JavaScript (ES6+)', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'React', icon: SiReact },
      { name: 'Redux Toolkit', icon: SiRedux },
      { name: 'React Router', icon: SiReactrouter },
      { name: 'Bootstrap 5', icon: SiBootstrap },
      { name: 'i18next', icon: FiGlobe },
    ],
  },
  {
    key: 'programming',
    icon: FiCode,
    className: 'skills-card--programming',
    number: '02',
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'C++', icon: SiCplusplus },
    ],
  },
  {
    key: 'databases',
    icon: FiDatabase,
    className: 'skills-card--databases',
    number: '03',
    skills: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'SQLite', icon: SiSqlite },
    ],
  },
  {
    key: 'backend',
    icon: FiServer,
    className: 'skills-card--backend',
    number: '04',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'Django', icon: SiDjango },
      { name: 'RESTful APIs', icon: FiServer },
    ],
  },
  {
    key: 'tools',
    icon: FiTool,
    className: 'skills-card--tools',
    number: '05',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'npm', icon: SiNpm },
      { name: 'Vite', icon: SiVite },
      { name: 'Visual Studio Code', icon: FiMonitor },
      { name: 'Firebase Hosting', icon: SiFirebase },
      { name: 'GitHub Actions', icon: SiGithubactions },
      { name: 'Figma', icon: SiFigma },
    ],
  },
  {
    key: 'concepts',
    icon: FiLayers,
    className: 'skills-card--concepts',
    number: '06',
    skills: [
      { name: 'OOP', icon: FiBox },
      { name: 'Data Structures', icon: FiDatabase },
      { name: 'Responsive Design', icon: FiMonitor },
      { name: 'Basic UI/UX Principles', icon: FiLayers },
      { name: 'MVC', icon: FiGitBranch },
      { name: 'Component-Based Architecture', icon: FiCode },
      { name: 'State Management', icon: FiGitBranch },
    ],
  },
]

/* =========================
   Component
========================= */

function Skills(): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <section
      id="skills"
      className="skills-section container-custom"
      aria-labelledby="skills-title"
    >
      <header className="skills-header">
        <span className="skills-label">
          {t('home.skills.label')}
        </span>

        <h2 className="skills-title" id="skills-title">
          {t('home.skills.title')}
        </h2>

        <p className="skills-description">
          {t('home.skills.description')}
        </p>
      </header>

      <div className="skills-grid">
        {skillCategories.map((category) => {
          const CategoryIcon = category.icon
          const titleId = `skills-${category.key}-title`

          return (
            <article
              className={`skills-card ${category.className}`}
              key={category.key}
              aria-labelledby={titleId}
            >
              <div className="skills-card-header">
                <span
                  className="skills-card-icon"
                  aria-hidden="true"
                >
                  <CategoryIcon />
                </span>

                <div className="skills-card-heading">
                  <span
                    className="skills-card-number"
                    aria-hidden="true"
                  >
                    {category.number}
                  </span>

                  <h3
                    className="skills-card-title"
                    id={titleId}
                  >
                    {t(`home.skills.${category.key}`)}
                  </h3>
                </div>

                <span
                  className="skills-card-count"
                  aria-label={`${category.skills.length} skills`}
                >
                  {String(category.skills.length).padStart(2, '0')}
                </span>
              </div>

              <ul
                className="skills-list"
                aria-labelledby={titleId}
              >
                {category.skills.map((skill) => {
                  const SkillIcon = skill.icon

                  return (
                    <li
                      className="skill-item"
                      key={skill.name}
                    >
                      <SkillIcon
                        className="skill-item-icon"
                        aria-hidden="true"
                      />

                      <span className="skill-item-name">
                        {skill.name}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Skills
