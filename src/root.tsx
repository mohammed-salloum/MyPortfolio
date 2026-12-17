
import type { ReactNode } from 'react'

import {
  Links,
  Meta,
  Outlet,
  Scripts,
  useLoaderData,
  useLocation,
  useRouteLoaderData,
  type LoaderFunctionArgs,
} from 'react-router'

import {
  isLocale,
  type Locale,
} from './constants/locales'

import { PreferencesProvider } from './context/Preferences'

import ScrollToTop from './components/ui/ScrollToTop/ScrollToTop'

import ConnectivityFavicon from './components/features/Connectivity/ConnectivityFavicon'

import usePageTitle from './hooks/usePageTitle'

import i18n from './i18n'

// Third-party styles
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

// Global styles
import './index.css'

/* =========================
   Root Loader
========================= */

export function loader({ request }: LoaderFunctionArgs) {
  const firstSegment = new URL(request.url)
    .pathname
    .split('/')
    .filter(Boolean)[0]

  const locale: Locale = isLocale(firstSegment)
    ? firstSegment
    : 'en'

  return { locale }
}

/* =========================
   Initial Page Title
========================= */

function getPageTitle(
  pathname: string,
  locale: Locale,
): string {
  const segments = pathname.split('/').filter(Boolean)

  // The second segment identifies the page
  // for both supported and unsupported locale prefixes.
  const page = segments[1]

  const translate = i18n.getFixedT(locale, 'translation')

  const pageKey =
    page === 'about'
      ? 'seo.pages.about.title'
      : page === 'contact'
        ? 'seo.pages.contact.title'
        : 'seo.pages.home.title'

  return `${translate(pageKey)} | ${translate('common.brandName')}`
}

/* =========================
   Early Preferences Script
========================= */

const EARLY_PREFERENCES_SCRIPT = `
;(function () {
  const root = document.documentElement

  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual'
  }

  const STORAGE_KEY = 'portfolio-preferences'

  const defaults = {
    locale: 'en',
    theme: 'dark',
    accentColor: '#16dcd2',
    fontFamily: 'auto',
    fontSize: 16,
    reducedMotion: false,
    highContrast: false,
  }

  const validLocales = ['en', 'ar', 'de']
  const validThemes = ['dark', 'light', 'system']
  const validFonts = ['auto', 'Inter', 'Cairo', 'system']

  let saved = {}

  try {
    const stored = localStorage.getItem(STORAGE_KEY)

    if (stored) {
      const parsed = JSON.parse(stored)

      if (
        typeof parsed === 'object' &&
        parsed !== null &&
        !Array.isArray(parsed)
      ) {
        saved = parsed
      }
    }
  } catch {
    // Use defaults when saved preferences are unavailable.
  }

  const pathSegments = window.location.pathname
    .split('/')
    .filter(Boolean)

  const localeFromUrl = pathSegments[0]

  let locale = defaults.locale

  if (!localeFromUrl) {
    locale = validLocales.includes(saved.locale)
      ? saved.locale
      : defaults.locale
  } else if (validLocales.includes(localeFromUrl)) {
    locale = localeFromUrl
  }

  // Redirect the root URL before React starts rendering.

  if (window.location.pathname === '/') {
    window.location.replace(
      '/' + locale + '/' +
      window.location.search +
      window.location.hash,
    )

    return
  }

  /* =========================
     Initial Navigation State
  ========================= */

  // The fragment is available only in the browser.
  // Apply the temporary visual state on locale home routes only.

  const isLocaleHomePage =
    pathSegments.length === 1 &&
    validLocales.includes(localeFromUrl)

  if (isLocaleHomePage) {
    const hash = window.location.hash

    let initialSection = hash.slice(1)

    try {
      initialSection = decodeURIComponent(initialSection)
    } catch {
      // Keep the original hash value.
    }

    if (
      ['home', 'skills', 'services', 'projects'].includes(initialSection)
    ) {
      root.dataset.initialActiveSection = initialSection
    }
  }

  // Prevent the initial hash position from flashing at the top.
  if (window.location.hash) {
    root.dataset.hashPending = 'true'
  }

  /* =========================
     Theme Preferences
  ========================= */

  const theme = validThemes.includes(saved.theme)
    ? saved.theme
    : defaults.theme

  const systemThemeQuery = window.matchMedia(
    '(prefers-color-scheme: dark)',
  )

  const resolvedTheme =
    theme === 'system'
      ? systemThemeQuery.matches
        ? 'dark'
        : 'light'
      : theme

  root.dataset.themePreference = theme
  root.dataset.theme = resolvedTheme

  /* =========================
     Accent Color
  ========================= */

  const accentColor =
    typeof saved.accentColor === 'string' &&
    /^#[0-9a-fA-F]{6}$/.test(saved.accentColor)
      ? saved.accentColor
      : defaults.accentColor

  root.style.setProperty(
    '--user-accent-color',
    accentColor,
  )

  const accentHex = accentColor.slice(1)

  const accentRgb = [
    Number.parseInt(accentHex.slice(0, 2), 16),
    Number.parseInt(accentHex.slice(2, 4), 16),
    Number.parseInt(accentHex.slice(4, 6), 16),
  ].join(', ')

  root.style.setProperty(
    '--user-accent-rgb',
    accentRgb,
  )

  /* =========================
     Font Preferences
  ========================= */

  const fontFamily = validFonts.includes(saved.fontFamily)
    ? saved.fontFamily
    : defaults.fontFamily

  let resolvedFont

  if (fontFamily === 'auto') {
    resolvedFont = locale === 'ar'
      ? 'var(--font-arabic)'
      : 'var(--font-primary)'
  } else if (fontFamily === 'system') {
    resolvedFont =
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  } else {
    resolvedFont = '"' + fontFamily + '", sans-serif'
  }

  root.style.setProperty(
    '--user-font-family',
    resolvedFont,
  )

  /* =========================
     Font Size
  ========================= */

  const fontSize =
    Number.isInteger(saved.fontSize) &&
    saved.fontSize >= 14 &&
    saved.fontSize <= 20
      ? saved.fontSize
      : defaults.fontSize

  root.style.setProperty(
    '--user-font-size',
    fontSize + 'px',
  )

  /* =========================
     Accessibility Preferences
  ========================= */

  const reducedMotion =
    typeof saved.reducedMotion === 'boolean'
      ? saved.reducedMotion
      : defaults.reducedMotion

  const highContrast =
    typeof saved.highContrast === 'boolean'
      ? saved.highContrast
      : defaults.highContrast

  root.dataset.reducedMotion = String(reducedMotion)
  root.dataset.highContrast = String(highContrast)

  /* =========================
     Document Preferences
  ========================= */

  root.lang = locale
  root.dir = locale === 'ar' ? 'rtl' : 'ltr'
  root.dataset.locale = locale

  const themeColor =
    resolvedTheme === 'dark'
      ? '#0b1120'
      : '#f5f7f6'

  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', themeColor)
})()
`

/* =========================
   Initial Hash Restoration
========================= */

const INITIAL_HASH_SCRIPT = `
;(function () {
  const root = document.documentElement
  const hash = window.location.hash

  // No hash or home section: no restoration is required.
  if (!hash || hash === '#home') {
    delete root.dataset.hashPending
    root.dataset.initialHashRestored = 'true'
    return
  }

  let sectionId

  try {
    sectionId = decodeURIComponent(hash.slice(1))
  } catch {
    sectionId = hash.slice(1)
  }

  let observer = null
  let isPageLoaded = document.readyState === 'complete'

  function stopObserving() {
    observer?.disconnect()
    observer = null
  }

  function cleanup() {
    stopObserving()

    window.removeEventListener(
      'load',
      handleLoad,
    )
  }

  function restoreInitialHash() {
    const target = document.getElementById(sectionId)

    if (!target) {
      return false
    }

    target.scrollIntoView({
      behavior: 'instant',
      block: 'start',
    })

    root.dataset.initialHashRestored = 'true'
    delete root.dataset.hashPending

    if (isPageLoaded) {
      cleanup()
    } else {
      // The load handler will restore once more after resources load.
      stopObserving()
    }

    return true
  }

  function handleLoad() {
    isPageLoaded = true

    // Restore again after images and other resources load.
    if (restoreInitialHash()) {
      cleanup()
      return
    }

    // The target does not exist after the page has loaded.
    cleanup()
    delete root.dataset.hashPending
  }

  // Observe DOM changes until the target section appears.
  observer = new MutationObserver(() => {
    restoreInitialHash()
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  })

  window.addEventListener(
    'load',
    handleLoad,
    { once: true },
  )

  // Try immediately in case the target already exists.
  restoreInitialHash()

  // Handle execution after the load event.
  if (isPageLoaded) {
    handleLoad()
  }
})()
`

/* =========================
   Document Layout
========================= */

export function Layout({
  children,
}: {
  children: ReactNode
}): React.JSX.Element {
  const rootData = useRouteLoaderData('root') as
    | { locale: Locale }
    | undefined

  const locale = rootData?.locale ?? 'en'

  const { pathname } = useLocation()

  // Generate the localized title during prerendering.
  const pageTitle = getPageTitle(pathname, locale)

  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      data-locale={locale}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <meta charSet="UTF-8" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />

        <title>{pageTitle}</title>

        <meta
          name="theme-color"
          content="#0b1120"
        />

        {/* Early Preferences — before external stylesheets */}

        <script
          dangerouslySetInnerHTML={{
            __html: EARLY_PREFERENCES_SCRIPT,
          }}
        />

        {/* Preload Arabic Font */}

        <link
          rel="preload"
          href="/fonts/cairo/Cairo-VF.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* Primary Metadata */}

        <meta name="author" content="Mohammed Salloum" />

        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />

        <meta
          name="googlebot"
          content="index, follow, max-image-preview:large"
        />

        <meta
          name="application-name"
          content="Mohammed Salloum"
        />

        {/* Open Graph Defaults */}

        <meta property="og:type" content="website" />

        <meta
          property="og:image"
          content="https://mohammedsalloum.web.app/images/og-image-v2.jpg"
        />

        <meta
          property="og:image:secure_url"
          content="https://mohammedsalloum.web.app/images/og-image-v2.jpg"
        />

        <meta
          property="og:image:type"
          content="image/jpeg"
        />

        <meta
          property="og:image:width"
          content="1200"
        />

        <meta
          property="og:image:height"
          content="630"
        />

        <meta
          property="og:image:alt"
          content="Mohammed Salloum - Frontend Developer specializing in React and TypeScript"
        />

        <meta property="og:locale:alternate" content="en_US" />
        <meta property="og:locale:alternate" content="ar_AR" />
        <meta property="og:locale:alternate" content="de_DE" />

        {/* Twitter Card Defaults */}

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:image"
          content="https://mohammedsalloum.web.app/images/og-image-v2.jpg"
        />

        <meta
          name="twitter:image:alt"
          content="Mohammed Salloum - Frontend Developer"
        />

        {/* Structured Data */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Mohammed Salloum',
              url: 'https://mohammedsalloum.web.app',
              jobTitle: 'Frontend Developer',
              description:
                'Frontend Developer specializing in React, TypeScript, JavaScript, and modern responsive web applications.',
              knowsAbout: [
                'React',
                'TypeScript',
                'JavaScript',
                'Responsive Web Design',
                'Frontend Development',
              ],
              sameAs: [
                'https://github.com/mohammed-salloum',
                'https://www.linkedin.com/in/mohammed-salloum-dev/',
              ],
            }),
          }}
        />

        {/* Favicons */}

        <link
          rel="icon"
          href="/icons/online/favicon-online.ico"
          sizes="any"
          data-connectivity-icon
          data-online-href="/icons/online/favicon-online.ico"
          data-offline-href="/icons/offline/favicon-offline.ico"
        />

        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/icons/online/favicon-online-16.png"
          data-connectivity-icon
          data-online-href="/icons/online/favicon-online-16.png"
          data-offline-href="/icons/offline/favicon-offline-16.png"
        />

        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/icons/online/favicon-online-32.png"
          data-connectivity-icon
          data-online-href="/icons/online/favicon-online-32.png"
          data-offline-href="/icons/offline/favicon-offline-32.png"
        />

        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/icons/online/favicon-online-180.png"
        />

        <link rel="manifest" href="/site.webmanifest" />

        <Meta />
        <Links />
      </head>

      <body>
        {/* Restore the initial hash before React hydration */}

        <script
          dangerouslySetInnerHTML={{
            __html: INITIAL_HASH_SCRIPT,
          }}
        />

        {children}

        <Scripts />
      </body>
    </html>
  )
}

/* =========================
   Root Component
========================= */

function Root(): React.JSX.Element {
  const { locale } = useLoaderData<typeof loader>()

  // Update document title and SEO metadata on every route.
  usePageTitle()

  return (
    <PreferencesProvider initialLocale={locale}>
      <>
        <Outlet />
        <ScrollToTop />
        <ConnectivityFavicon />
      </>
    </PreferencesProvider>
  )
}

export default Root
