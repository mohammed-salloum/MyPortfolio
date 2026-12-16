
import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

/* =========================
   SEO Configuration
========================= */

const SITE_URL = 'https://mohammedsalloum.web.app'

type Page = 'home' | 'about' | 'contact'
type Locale = 'en' | 'ar' | 'de'

// Maps each page to its SEO translation keys.
const PAGE_SEO_KEYS: Record<
  Page,
  { title: string; description: string }
> = {
  home: {
    title: 'seo.pages.home.title',
    description: 'seo.pages.home.description',
  },
  about: {
    title: 'seo.pages.about.title',
    description: 'seo.pages.about.description',
  },
  contact: {
    title: 'seo.pages.contact.title',
    description: 'seo.pages.contact.description',
  },
}

// Supported application locales.
const SUPPORTED_LOCALES: Locale[] = ['en', 'ar', 'de']

// Open Graph locale identifiers.
const LOCALE_CODES: Record<Locale, string> = {
  en: 'en_US',
  ar: 'ar_AR',
  de: 'de_DE',
}

/* =========================
   Metadata Helpers
========================= */

// Updates an existing meta tag without creating a new one.
function updateMeta(selector: string, content: string): void {
  document
    .querySelector<HTMLMetaElement>(selector)
    ?.setAttribute('content', content)
}

// Updates an existing link element.
function updateLink(id: string, href: string): void {
  document.getElementById(id)?.setAttribute('href', href)
}

/* =========================
   Page SEO Hook
========================= */

/**
 * Updates page title and SEO metadata based on
 * the current route and its corresponding language.
 */
function usePageTitle(): void {
  const { pathname } = useLocation()
  const { i18n } = useTranslation()

  useLayoutEffect(() => {
    // Extract locale and page segments from the URL.
    const pathSegments = pathname.split('/').filter(Boolean)

    const routeLocale = pathSegments[0] as Locale

    const hasValidLocale =
      SUPPORTED_LOCALES.includes(routeLocale)

    const locale: Locale = hasValidLocale
      ? routeLocale
      : 'en'

    // Always translate using the locale from the URL.
    const translate = i18n.getFixedT(locale, 'translation')

    const pageSegment = pathSegments[1]

    // Check whether the current URL matches a known route.
    const isKnownRoute =
      pathname === '/' ||
      (
        hasValidLocale &&
        (
          pathSegments.length === 1 ||
          (
            pathSegments.length === 2 &&
            (pageSegment === 'about' || pageSegment === 'contact')
          )
        )
      )

    const brandName = translate('common.brandName')

    /* =========================
       Resolve Page Title
    ========================= */

    let title: string

    if (!isKnownRoute) {
      title = `${translate('notFound.title')} | ${brandName}`
    } else {
      const currentPage: Page =
        pageSegment === 'about' || pageSegment === 'contact'
          ? pageSegment
          : 'home'

      const pageSeo = PAGE_SEO_KEYS[currentPage]

      const pageTitle = translate(pageSeo.title)
      const pageDescription = translate(pageSeo.description)

      title = `${pageTitle} | ${brandName}`

      // Generate localized URLs with trailing slashes.
      const routeSuffix = pathSegments.slice(1).join('/')

      const localizedUrl = (targetLocale: Locale): string =>
        `${SITE_URL}/${targetLocale}/${routeSuffix ? `${routeSuffix}/` : ''}`

      const canonicalUrl = localizedUrl(locale)

      /* =========================
         Standard Metadata
      ========================= */

      updateMeta('meta[name="description"]', pageDescription)

      /* =========================
         Open Graph Metadata
      ========================= */

      updateMeta('meta[property="og:title"]', title)
      updateMeta('meta[property="og:description"]', pageDescription)
      updateMeta('meta[property="og:url"]', canonicalUrl)
      updateMeta('meta[property="og:site_name"]', brandName)
      updateMeta('meta[property="og:locale"]', LOCALE_CODES[locale])

      /* =========================
         Twitter Metadata
      ========================= */

      updateMeta('meta[name="twitter:title"]', title)
      updateMeta('meta[name="twitter:description"]', pageDescription)

      /* =========================
         Canonical URL
      ========================= */

      updateLink('canonical-link', canonicalUrl)

      /* =========================
         Hreflang URLs
      ========================= */

      updateLink('hreflang-en', localizedUrl('en'))
      updateLink('hreflang-ar', localizedUrl('ar'))
      updateLink('hreflang-de', localizedUrl('de'))
      updateLink('hreflang-default', localizedUrl('en'))
    }

    /* =========================
       Document Title
    ========================= */

    document.title = title
  }, [pathname, i18n])
}

export default usePageTitle
