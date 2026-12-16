
import en from '../i18n/locales/en/translation.json'
import ar from '../i18n/locales/ar/translation.json'
import de from '../i18n/locales/de/translation.json'

import {
  SUPPORTED_LOCALES,
  type Locale,
} from '../constants/locales'

/* =========================
   SEO Configuration
========================= */

const SITE_URL = 'https://mohammedsalloum.web.app'

const translations = {
  en,
  ar,
  de,
}

export type SeoPage = 'home' | 'about' | 'contact'

const PAGE_PATHS: Record<SeoPage, string> = {
  home: '',
  about: 'about',
  contact: 'contact',
}

const LOCALE_CODES: Record<Locale, string> = {
  en: 'en_US',
  ar: 'ar_AR',
  de: 'de_DE',
}

/* =========================
   Page SEO Data
========================= */

export function getPageSeo(
  locale: Locale,
  page: SeoPage,
) {
  const translation = translations[locale]

  const pageSeo = translation.seo.pages[page]
  const brandName = translation.common.brandName

  const title = `${pageSeo.title} | ${brandName}`

  const pagePath = PAGE_PATHS[page]

  const canonicalUrl = `${SITE_URL}/${locale}${
    pagePath ? `/${pagePath}` : ''
  }`

  return {
    title,
    description: pageSeo.description,
    brandName,
    locale,
    localeCode: LOCALE_CODES[locale],
    canonicalUrl,
  }
}

/* =========================
   Meta Descriptors
========================= */

export function getSeoMeta(
  locale: Locale,
  page: SeoPage,
) {
  const seo = getPageSeo(locale, page)

  return [
    {
      title: seo.title,
    },
    {
      name: 'description',
      content: seo.description,
    },
    {
      property: 'og:title',
      content: seo.title,
    },
    {
      property: 'og:description',
      content: seo.description,
    },
    {
      property: 'og:url',
      content: seo.canonicalUrl,
    },
    {
      property: 'og:site_name',
      content: seo.brandName,
    },
    {
      property: 'og:locale',
      content: seo.localeCode,
    },
    {
      name: 'twitter:title',
      content: seo.title,
    },
    {
      name: 'twitter:description',
      content: seo.description,
    },
  ]
}

/* =========================
   Canonical and Hreflang Links
========================= */

export function getSeoLinks(
  locale: Locale,
  page: SeoPage,
) {
  const pagePath = PAGE_PATHS[page]

  const localizedUrl = (targetLocale: Locale): string =>
    `${SITE_URL}/${targetLocale}${
      pagePath ? `/${pagePath}` : ''
    }`

  return [
    {
      rel: 'canonical',
      href: localizedUrl(locale),
    },
    ...SUPPORTED_LOCALES.map((targetLocale) => ({
      rel: 'alternate',
      hrefLang: targetLocale,
      href: localizedUrl(targetLocale),
    })),
    {
      rel: 'alternate',
      hrefLang: 'x-default',
      href: localizedUrl('en'),
    },
  ]
}
