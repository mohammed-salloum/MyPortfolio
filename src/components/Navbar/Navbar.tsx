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

import Brand from '../../components/Brand/Brand'
import BrandWatermark from '../../components/BrandWatermark/BrandWatermark'
import Button from '../../components/Button/Button'
import LanguageSwitcher from '../../components/LanguageSwitcher/LanguageSwitcher'
import Search from '../../components/Search/Search'
import SettingsPanel from '../SettingsPanel/SettingsPanel'

import { projects } from '../../data/projectData'
import { contactEmail, contactMethods } from '../../data/contactData'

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

type HomeSection = 'home' | 'skills' | 'services' | 'projects'

type TrackedHomeSection = Exclude<HomeSection, 'home'>

const homeSections: readonly TrackedHomeSection[] = [
  'skills',
  'services',
  'projects',
]

/* =========================
   Navbar
========================= */

function Navbar(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false)

  const [activePreview, setActivePreview] =
    useState<PreviewKey | null>(null)

  const [activeSection, setActiveSection] =
    useState<HomeSection>('home')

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
     Preview Data
  ========================= */

  const dentFlow = projects.find(
    (project) => project.id === 'dentflow',
  )

  const previewSocials = contactMethods.filter(
    (method) =>
      method.key === 'github' ||
      method.key === 'linkedin',
  )

  /* =========================
     Navigation URLs
  ========================= */

  const getLinkPath = (
    path: string,
    hash: string,
  ): string => {
    return `${homePath}${path}${hash}`
  }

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
     Active Section Tracking
  ========================= */

  useEffect(() => {
    if (!isHomePage) {
      setActiveSection('home')
      return
    }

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

    if (sections.length === 0) {
      setActiveSection('home')
      return
    }

    const updateActiveSection = (): void => {
      const activationLine = Math.min(
        window.innerHeight * 0.38,
        280,
      )

      let currentSection: HomeSection = 'home'

      for (const section of sections) {
        const sectionTop =
          section.element.getBoundingClientRect().top

        if (sectionTop <= activationLine) {
          currentSection = section.id
        } else {
          break
        }
      }

      const isAtPageBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2

      if (isAtPageBottom) {
        currentSection = sections[sections.length - 1].id
      }

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', updateActiveSection, {
      passive: true,
    })

    window.addEventListener('resize', updateActiveSection)

    // Supports direct navigation to a URL containing a hash.
    updateActiveSection()

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [isHomePage, location.pathname])

  /* =========================
     Close Menu On Navigation
  ========================= */

  useEffect(() => {
    closeNavigation()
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

            <div className="navbar-preview-skills">
              {[
                'React',
                'TypeScript',
                'JavaScript',
                'HTML5',
                'CSS3',
                'Redux Toolkit',
                'Node.js',
                'Git',
              ].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        )

      case 'services':
        return (
          <div className="navbar-preview-content navbar-preview-standard">
            <div className="navbar-preview-copy">
              <span className="navbar-preview-eyebrow">
                {t('navigation.services')}
              </span>

              <h3>{t('home.services.title')}</h3>

              <p>{t('home.services.description')}</p>
            </div>

            <div className="navbar-preview-services">
              {[
                {
                  key: 'webDevelopment',
                  icon: 'bi-code-square',
                  number: '01',
                },
                {
                  key: 'responsiveDesign',
                  icon: 'bi-phone',
                  number: '02',
                },
                {
                  key: 'interactiveInterfaces',
                  icon: 'bi-mouse',
                  number: '03',
                },
              ].map((service) => (
                <div
                  className="navbar-preview-service"
                  key={service.key}
                >
                  <span className="navbar-preview-service-number">
                    {service.number}
                  </span>

                  <span className="navbar-preview-service-icon">
                    <i
                      className={`bi ${service.icon}`}
                      aria-hidden="true"
                    />
                  </span>

                  <span className="navbar-preview-service-title">
                    {t(`home.services.items.${service.key}.title`)}
                  </span>

                  <i
                    className="bi bi-arrow-up-right navbar-preview-service-arrow"
                    aria-hidden="true"
                  />
                </div>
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
                {dentFlow?.technologies.slice(0, 4).map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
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

              <h3>{t('contact.title')}</h3>

              <p>{t('contact.description')}</p>

              <span className="navbar-preview-caption">
                <span className="navbar-preview-status-dot" />
                {t('common.portfolio')}
              </span>
            </div>

            <div className="navbar-preview-contact-actions">
              <a
                href={contactEmail.href}
                className="navbar-preview-email"
              >
                <span className="navbar-preview-email-icon">
                  <i
                    className="bi bi-envelope"
                    aria-hidden="true"
                  />
                </span>

                <span>{contactEmail.address}</span>

                <i
                  className="bi bi-arrow-up-right"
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
        {/* Brand */}

        <div className="site-navbar-brand">
          <Brand
            href={homePath}
            onClick={closeNavigation}
          />
        </div>

        {/* Desktop Navigation */}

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

        {/* Shared Actions */}

        <div
          className="site-navbar-actions"
          onMouseEnter={closePreview}
        >
          <Search />

          <LanguageSwitcher />

          <SettingsPanel />

          {/* Mobile Toggle */}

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

        {/* Footer */}

        <div className="site-mobile-navigation-footer">
          <span>{t('common.portfolio').toUpperCase()}</span>

          <span>
            © {new Date().getFullYear()}
          </span>
        </div>

        {/* Brand Watermark */}

        <BrandWatermark className="site-mobile-navigation-watermark" />
      </div>
    </header>
  )
}

export default Navbar