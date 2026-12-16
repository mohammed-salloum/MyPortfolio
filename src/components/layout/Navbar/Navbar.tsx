import {
  useCallback,
  useEffect,
  useState,
} from 'react'

import {
  Link,
  useLocation,
  useParams,
} from 'react-router-dom'

import { useTranslation } from 'react-i18next'

import { useActiveSection } from './hooks/useActiveSection'
import { useMobileNavigation } from './hooks/useMobileNavigation'

import NavigationPreview, {
  type PreviewKey,
} from './components/NavigationPreview'

import Brand from '../../branding/Brand/Brand'
import BrandWatermark from '../../branding/BrandWatermark/BrandWatermark'
import Button from '../../ui/Button/Button'
import LanguageSwitcher from '../../features/LanguageSwitcher/LanguageSwitcher'
import Search from '../../features/Search/Search'
import SettingsPanel from '../../features/SettingsPanel/SettingsPanel'

import './Navbar.css'

/* =========================
   Navigation Links
========================= */

const navigationLinks = [
  {
    key: 'home',
    path: '',
    hash: '',
    icon: 'bi-house-door',
  },
  {
    key: 'about',
    path: '/about',
    hash: '',
    icon: 'bi-person',
  },
  {
    key: 'skills',
    path: '',
    hash: '#skills',
    icon: 'bi-code-slash',
  },
  {
    key: 'services',
    path: '',
    hash: '#services',
    icon: 'bi-layers',
  },
  {
    key: 'projects',
    path: '',
    hash: '#projects',
    icon: 'bi-kanban',
  },
  {
    key: 'contact',
    path: '/contact',
    hash: '',
    icon: 'bi-envelope',
  },
] as const

/* =========================
   Navigation Helpers
========================= */

function getLinkPath(
  homePath: string,
  path: string,
  hash: string,
): string {
  if (!path && !hash) return homePath

  return `${homePath.replace(/\/$/, '')}${path}${hash}`
}

/* =========================
   Navbar
========================= */

function Navbar(): React.JSX.Element {
  const [activePreview, setActivePreview] =
    useState<PreviewKey | null>(null)

  /* =========================
     Router & Translation
  ========================= */

  const { t } = useTranslation()
  const { locale } = useParams<{ locale: string }>()
  const location = useLocation()

  const currentLocale = locale ?? 'en'
  const homePath = `/${currentLocale}/`
  const localizedBasePath = `/${currentLocale}`

  const isHomePage =
    location.pathname === homePath ||
    location.pathname === localizedBasePath

  /* =========================
     Mobile Navigation
  ========================= */

  const closePreview = useCallback((): void => {
    setActivePreview(null)
  }, [])

  const {
    isOpen,
    toggleRef,
    mobileNavigationRef,
    closeMenu,
    toggleMenu: toggleMobileMenu,
  } = useMobileNavigation({
    pathname: location.pathname,
    hash: location.hash,
    onBreakpointChange: closePreview,
  })

  const closeNavigation = useCallback((): void => {
    closeMenu()
    closePreview()
  }, [closeMenu, closePreview])

  const toggleMenu = (): void => {
    toggleMobileMenu()
    closePreview()
  }

  /* =========================
     Mobile Navigation State
  ========================= */

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent<boolean>('mobile-navigation-change', {
        detail: isOpen,
      }),
    )
  }, [isOpen])

  /* =========================
     Preview Controls
  ========================= */

  const showPreview = (key: PreviewKey | 'home'): void => {
    if (key === 'home') {
      closePreview()
      return
    }

    setActivePreview(key)
  }

  /* =========================
     Active Section
  ========================= */

  const activeSection = useActiveSection({
    isHomePage,
    pathname: location.pathname,
    hash: location.hash,
  })

  /* =========================
     Active Navigation Link
  ========================= */

  const normalizedPathname =
    location.pathname.replace(/\/+$/, '') || '/'

  const isContactPage =
    normalizedPathname === `${localizedBasePath}/contact`

  const isAboutPage =
    normalizedPathname === `${localizedBasePath}/about`

  const activeLink = isHomePage
    ? activeSection
    : isContactPage
      ? 'contact'
      : isAboutPage
        ? 'about'
        : null

  /* =========================
     Close Preview On Navigation
  ========================= */

  useEffect(() => {
    const animationFrameId = window.requestAnimationFrame(() => {
      closePreview()
    })

    return () => {
      window.cancelAnimationFrame(animationFrameId)
    }
  }, [
    location.pathname,
    location.hash,
    closePreview,
  ])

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
                to={getLinkPath(homePath, link.path, link.hash)}
                onClick={closeNavigation}
                onMouseEnter={() => showPreview(link.key)}
                onFocus={() => showPreview(link.key)}
                className={[
                  link.key === 'contact'
                    ? 'site-navbar-contact'
                    : 'site-navbar-link',
                  link.key === 'home'
                    ? 'site-navbar-home-link'
                    : '',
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

      <NavigationPreview activePreview={activePreview} />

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
                to={getLinkPath(homePath, link.path, link.hash)}
                onClick={closeNavigation}
                className={[
                  link.key === 'home'
                    ? 'site-navbar-home-link'
                    : '',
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
                <span className="site-mobile-navigation-link-content">
                  <i
                    className={`bi ${link.icon} site-mobile-navigation-icon`}
                    aria-hidden="true"
                  />

                  <span>
                    {t(`navigation.${link.key}`)}
                  </span>
                </span>

                <i
                  className="bi bi-arrow-up-right site-mobile-navigation-arrow directional-arrow directional-arrow-diagonal is-interactive"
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