
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

/* =========================
   Page Title
========================= */

function usePageTitle(): void {
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const pageTitles: Record<string, string> = {
      home: 'navigation.home',
      about: 'navigation.about',
      contact: 'navigation.contact',
    }

    const pathSegments = pathname.split('/').filter(Boolean)

    const currentPage = pathSegments[1] ?? 'home'

    const pageTitleKey =
      pageTitles[currentPage] ?? 'navigation.home'

    document.title = `${t(pageTitleKey)} | ${t('common.brandName')}`
  }, [pathname, t, i18n.language])
}

export default usePageTitle
