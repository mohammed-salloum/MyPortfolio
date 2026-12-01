
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

/* =========================
   Page Title Configuration
========================= */

// Maps route segments to their corresponding translation keys.
const PAGE_TITLE_KEYS: Record<string, string> = {
  home: 'navigation.home',
  about: 'navigation.about',
  contact: 'navigation.contact',
}

/* =========================
   Page Title Hook
========================= */

/**
 * Updates the browser document title based on the current route
 * and active language.
 */
function usePageTitle(): void {
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    // Extract the page segment after the locale prefix.
    const pathSegments = pathname.split('/').filter(Boolean)
    const currentPage = pathSegments[1] ?? 'home'

    // Resolve the page title translation key.
    const pageTitleKey =
      PAGE_TITLE_KEYS[currentPage] ?? PAGE_TITLE_KEYS.home

    // Update the document title using the active translations.
    document.title = `${t(pageTitleKey)} | ${t('common.brandName')}`
  }, [pathname, t, i18n.language])
}

export default usePageTitle
