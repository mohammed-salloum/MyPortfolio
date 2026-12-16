
import { useEffect, useRef } from 'react'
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

import { VscVscode } from 'react-icons/vsc'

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
      { name: 'Visual Studio Code', icon: VscVscode },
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
  const sectionRef = useRef<HTMLElement>(null)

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
       Reveal All Elements
       Without IntersectionObserver
    ========================= */

    const revealAllElements = (): void => {
      revealElements.forEach((element) => {
        element.classList.add('is-visible')
      })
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
        revealAllElements()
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
        section.classList.remove('reveal-ready')
        revealAllElements()
        return
      }

      const unreachedElements = revealElements.filter(
        (element) => !element.classList.contains('is-visible'),
      )

      if (!unreachedElements.length) return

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
      id="skills"
      className="skills-section container-custom"
      aria-labelledby="skills-title"
    >
      <header className="skills-header">
        <span className="skills-label" data-reveal="header">
          {t('home.skills.label')}
        </span>

        <h2
          className="skills-title"
          id="skills-title"
          data-reveal="header"
        >
          {t('home.skills.titleStart')}{' '}
          <span>{t('home.skills.titleHighlight')}</span>
        </h2>

        <p className="skills-description" data-reveal="header">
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
              data-reveal="card"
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
                  aria-hidden="true"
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
