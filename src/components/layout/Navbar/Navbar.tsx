
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  Link,
  useLocation,
  useParams,
} from 'react-router-dom'

import { useTranslation } from 'react-i18next'

import Brand from '../../branding/Brand/Brand'
import BrandWatermark from '../../branding/BrandWatermark/BrandWatermark'
import Button from '../../ui/Button/Button'
import LanguageSwitcher from '../../features/LanguageSwitcher/LanguageSwitcher'
import Search from '../../features/Search/Search'
import SettingsPanel from '../../features/SettingsPanel/SettingsPanel'

import { projects } from '../../../data/projectData'
import { contactEmail, contactMethods } from '../../../data/contactData'

import './Navbar.css'

/* =========================
   Navigation Links
========================= */

const navigationLinks = [
  { key: 'home', path: '', hash: '#home' },
  { key: 'about', path: '/about', hash: '' },
  { key: 'skills', path: '', hash: '#skills' },
  { key: 'services', path: '', hash: '#services' },
  { key: 'projects', path: '', hash: '#projects' },
  { key: 'contact', path: '/contact', hash: '' },
] as const

type PreviewKey = Exclude<
  (typeof navigationLinks)[number]['key'],
  'home'
>

type HomeSection =
  | 'home'
  | 'skills'
  | 'services'
  | 'projects'

type TrackedHomeSection = Exclude<HomeSection, 'home'>

const homeSections: readonly TrackedHomeSection[] = [
  'skills',
  'services',
  'projects',
]

/* =========================
   Initial Home Section
========================= */

function getHomeSectionFromHash(
  hash: string,
): HomeSection | null {
  if (!hash) return null

  let sectionId = hash.slice(1)

  try {
    sectionId = decodeURIComponent(sectionId)
  } catch {
    // Keep the original value if decoding fails.
  }

  if (sectionId === 'home') return 'home'

  return homeSections.find(
    (section) => section === sectionId,
  ) ?? null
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

const previewSocials = contactMethods

/* =========================
   Navbar
========================= */

function Navbar(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false)

  const [activePreview, setActivePreview] =
    useState<PreviewKey | null>(null)

  const [activeSection, setActiveSection] =
    useState<HomeSection>(
      () => getHomeSectionFromHash(window.location.hash) ?? 'home',
    )

  /* =========================
     Refs
  ========================= */

  const toggleRef = useRef<
    HTMLButtonElement | HTMLAnchorElement
  >(null)

  const mobileNavigationRef = useRef<HTMLDivElement>(null)

  const wasOpenRef = useRef(false)

  /* =========================
     Router & Translation
  ========================= */

  const { t } = useTranslation()
  const { locale } = useParams<{ locale: string }>()
  const location = useLocation()

  const currentLocale = locale ?? 'en'
  const homePath = `/${currentLocale}`

  const isHomePage =
    location.pathname === homePath ||
    location.pathname === `${homePath}/`

  /* =========================
     Navigation URLs
  ========================= */

  const getLinkPath = (
    path: string,
    hash: string,
  ): string => `${homePath}${path}${hash}`

  /* =========================
     Active Navigation Link
  ========================= */

  const activeLink = isHomePage
    ? activeSection
    : location.pathname === `${homePath}/contact`
      ? 'contact'
      : location.pathname === `${homePath}/about`
        ? 'about'
        : 'home'

  /* =========================
     Menu Controls
  ========================= */

  const closeMenu = useCallback((): void => {
    setIsOpen(false)
  }, [])

  const closePreview = useCallback((): void => {
    setActivePreview(null)
  }, [])

  const closeNavigation = useCallback((): void => {
    setIsOpen(false)
    setActivePreview(null)
  }, [])

  const toggleMenu = (): void => {
    setIsOpen((previous) => !previous)
    setActivePreview(null)
  }

  const showPreview = (key: PreviewKey | 'home'): void => {
    if (key === 'home') {
      closePreview()
      return
    }

    setActivePreview(key)
  }

  /* =========================
     Mobile Focus Management
  ========================= */

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true

      const firstLink =
        mobileNavigationRef.current?.querySelector<HTMLElement>(
          'a[href]',
        )

      firstLink?.focus()

      return
    }

    if (wasOpenRef.current) {
      toggleRef.current?.focus()
      wasOpenRef.current = false
    }
  }, [isOpen])

  /* =========================
     Responsive Breakpoint
  ========================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(min-width: 769px)',
    )

    const handleBreakpointChange = (
      event: MediaQueryListEvent,
    ): void => {
      if (!event.matches) return

      // Avoid focusing the hidden mobile toggle
      // when switching to desktop.
      wasOpenRef.current = false

      closeNavigation()
    }

    mediaQuery.addEventListener(
      'change',
      handleBreakpointChange,
    )

    return () => {
      mediaQuery.removeEventListener(
        'change',
        handleBreakpointChange,
      )
    }
  }, [closeNavigation])

  /* =========================
     Active Section Tracking
  ========================= */

  useEffect(() => {
    if (!isHomePage) return

    const sections = homeSections
      .map((id) => ({
        id,
        element: document.getElementById(id),
      }))
      .filter(
        (
          section,
        ): section is {
          id: TrackedHomeSection
          element: HTMLElement
        } => section.element instanceof HTMLElement,
      )

    if (sections.length === 0) return

    let animationFrameId = 0

    const updateActiveSection = (): void => {
      const activationLine = Math.min(
        window.innerHeight * 0.38,
        280,
      )

      let currentSection: HomeSection = 'home'
      let currentSectionTop = Number.NEGATIVE_INFINITY

      for (const section of sections) {
        const sectionTop =
          section.element.getBoundingClientRect().top

        if (
          sectionTop <= activationLine &&
          sectionTop > currentSectionTop
        ) {
          currentSection = section.id
          currentSectionTop = sectionTop
        }
      }

      const isAtPageBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2

      if (isAtPageBottom) {
        currentSection = sections[sections.length - 1].id
      }

      setActiveSection((previous) =>
        previous === currentSection
          ? previous
          : currentSection,
      )
    }

    const scheduleActiveSectionUpdate = (): void => {
      if (animationFrameId) return

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = 0
        updateActiveSection()
      })
    }

    window.addEventListener(
      'scroll',
      scheduleActiveSectionUpdate,
      { passive: true },
    )

    window.addEventListener(
      'resize',
      scheduleActiveSectionUpdate,
    )

    // Performs the initial section calculation asynchronously.
    scheduleActiveSectionUpdate()

    return () => {
      window.removeEventListener(
        'scroll',
        scheduleActiveSectionUpdate,
      )

      window.removeEventListener(
        'resize',
        scheduleActiveSectionUpdate,
      )

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId)
      }
    }
  }, [isHomePage, location.pathname, location.hash])

  /* =========================
     Close Menu On Navigation
  ========================= */

  useEffect(() => {
    const animationFrameId = window.requestAnimationFrame(() => {
      closeNavigation()
    })

    return () => {
      window.cancelAnimationFrame(animationFrameId)
    }
  }, [
    location.pathname,
    location.hash,
    closeNavigation,
  ])

  /* =========================
     Keyboard Support
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        return
      }

      if (event.key !== 'Tab') return

      const navigation = mobileNavigationRef.current

      if (!navigation) return

      const focusableElements =
        navigation.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )

      const firstElement = focusableElements[0]

      const lastElement =
        focusableElements[focusableElements.length - 1]

      if (!firstElement || !lastElement) return

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault()
        lastElement.focus()
        return
      }

      if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault()
        firstElement.focus()
        return
      }

      if (!navigation.contains(document.activeElement)) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closeMenu])

  /* =========================
     Body Scroll Lock
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  /* =========================
     Preview Content
  ========================= */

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

              <h3>{t('home.skills.title')}</h3>

              <p>{t('home.skills.description')}</p>
            </div>

            <ul
              className="navbar-preview-skills"
              aria-label={t('home.skills.title')}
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

              <h3>{t('home.services.title')}</h3>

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
                {dentFlow?.githubUrl && (
                  <a
                    href={dentFlow.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-preview-project-link"
                  >
                    <i className="bi bi-github" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}

                {dentFlow?.liveUrl && (
                  <a
                    href={dentFlow.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navbar-preview-project-link navbar-preview-project-link-primary"
                  >
                    <i className="bi bi-globe2" aria-hidden="true" />
                    <span>Live Demo</span>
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
                    className="bi bi-clock"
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
                <a
                  href={contactEmail.href}
                  className="navbar-preview-email"
                >
                  <i
                    className="bi bi-envelope"
                    aria-hidden="true"
                  />

                  <span>{contactEmail.address}</span>

                  <i
                    className="bi bi-arrow-up-right navbar-preview-email-arrow"
                    aria-hidden="true"
                  />
                </a>

                <div className="navbar-preview-socials">
                  {previewSocials.map((method) => (
                    <a
                      key={method.key}
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t(`footer.social.${method.key}`)}
                      title={t(`footer.social.${method.key}`)}
                    >
                      <i
                        className={`bi ${method.icon}`}
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  /* =========================
     Render
  ========================= */

  return (
    <header
      className="site-navbar"
      onMouseLeave={closePreview}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget

        if (
          !(nextTarget instanceof Node) ||
          !event.currentTarget.contains(nextTarget)
        ) {
          closePreview()
        }
      }}
    >
      <div className="site-navbar-container">
        <div className="site-navbar-brand">
          <Brand
            href={homePath}
            onClick={closeNavigation}
          />
        </div>

        <nav
          className="site-navbar-menu"
          aria-label={t('navigation.main')}
        >
          {navigationLinks.map((link) => {
            const isActive = activeLink === link.key

            return (
              <Link
                key={link.key}
                to={getLinkPath(link.path, link.hash)}
                onClick={closeNavigation}
                onMouseEnter={() => showPreview(link.key)}
                onFocus={() => showPreview(link.key)}
                className={[
                  link.key === 'contact'
                    ? 'site-navbar-contact'
                    : 'site-navbar-link',
                  isActive ? 'active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-current={
                  isActive
                    ? link.hash
                      ? 'location'
                      : 'page'
                    : undefined
                }
              >
                {t(`navigation.${link.key}`)}
              </Link>
            )
          })}
        </nav>

        <div
          className="site-navbar-actions"
          onMouseEnter={closePreview}
        >
          <Search />
          <LanguageSwitcher />
          <SettingsPanel />

          <Button
            ref={toggleRef}
            type="button"
            className={`site-navbar-toggle ${isOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label={
              isOpen
                ? t('navigation.close')
                : t('navigation.open')
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <span />
            <span />
            <span />
          </Button>
        </div>
      </div>

      {/* Desktop Navigation Preview */}

      <div
        className={`site-navbar-preview ${activePreview ? 'active' : ''}`}
        aria-hidden={!activePreview}
        inert={!activePreview}
      >
        <div className="site-navbar-preview-container">
          {renderPreviewContent()}
        </div>
      </div>

      {/* Mobile Overlay */}

      <div
        className={`site-navbar-overlay ${isOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Mobile Navigation */}

      <div
        ref={mobileNavigationRef}
        id="mobile-navigation"
        className={`site-mobile-navigation ${isOpen ? 'active' : ''}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <nav
          className="site-mobile-navigation-links"
          aria-label={t('navigation.mobile')}
        >
          {navigationLinks.map((link) => {
            const isActive = activeLink === link.key

            return (
              <Link
                key={link.key}
                to={getLinkPath(link.path, link.hash)}
                onClick={closeNavigation}
                className={isActive ? 'active' : ''}
                aria-current={
                  isActive
                    ? link.hash
                      ? 'location'
                      : 'page'
                    : undefined
                }
              >
                <span>{t(`navigation.${link.key}`)}</span>

                <i
                  className="bi bi-arrow-up-right"
                  aria-hidden="true"
                />
              </Link>
            )
          })}
        </nav>

        <div className="site-mobile-navigation-footer">
          <span>{t('common.portfolio').toUpperCase()}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <BrandWatermark className="site-mobile-navigation-watermark" />
      </div>
    </header>
  )
}

export default Navbar
