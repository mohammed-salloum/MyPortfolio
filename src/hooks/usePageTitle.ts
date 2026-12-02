
import { useEffect } from 'react'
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
 * the current route and active language.
 */
function usePageTitle(): void {
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    // Extract locale and page segments from the URL.
    const pathSegments = pathname.split('/').filter(Boolean)

    const routeLocale = pathSegments[0] as Locale

    const locale: Locale = SUPPORTED_LOCALES.includes(routeLocale)
      ? routeLocale
      : 'en'

    // Resolve the current page.
    const pageSegment = pathSegments[1]

    const currentPage: Page =
      pageSegment === 'about' || pageSegment === 'contact'
        ? pageSegment
        : 'home'

    // Get translated SEO content.
    const pageSeo = PAGE_SEO_KEYS[currentPage]

    const pageTitle = t(pageSeo.title)
    const pageDescription = t(pageSeo.description)
    const brandName = t('common.brandName')

    const title = `${pageTitle} | ${brandName}`

    // Generate localized URLs.
    const routeSuffix = pathSegments.slice(1).join('/')

    const localizedUrl = (targetLocale: Locale): string =>
      `${SITE_URL}/${targetLocale}${routeSuffix ? `/${routeSuffix}` : ''}`

    const canonicalUrl = localizedUrl(locale)

    /* =========================
       Document Title
    ========================= */

    document.title = title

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
  }, [pathname, t, i18n.language])
}

export default usePageTitle
