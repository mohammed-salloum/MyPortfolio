
import { useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'

import { isLocale } from '../constants/locales'
import { usePreferences } from '../context/PreferencesContext'
import Button from '../components/ui/Button/Button'
import BrandWatermark from '../components/branding/BrandWatermark/BrandWatermark'

import './not-found.css'

function NotFoundRoute(): React.JSX.Element {
  const { preferences } = usePreferences()
  const { i18n } = useTranslation()
  const { pathname } = useLocation()

  const pathLocale = pathname.split('/').filter(Boolean)[0]

  const locale = isLocale(pathLocale)
    ? pathLocale
    : preferences.locale

  const t = i18n.getFixedT(locale)

  const isArabic = locale === 'ar'

  return (
    <main
      className="not-found"
      lang={locale}
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <section
        className="not-found__content"
        aria-labelledby="not-found-title"
      >
        <div className="not-found__code" aria-hidden="true">
          <span>4</span>
          <span className="not-found__zero">0</span>
          <span>4</span>
        </div>

        <span className="not-found__eyebrow">
          {t('notFound.eyebrow')}
        </span>

        <h1 id="not-found-title">
          {t('notFound.title')}
        </h1>

        <p className="not-found__description">
          {t('notFound.description')}
        </p>

        <Button
          as="link"
          to={`/${locale}/`}
          className="not-found__home"
          icon={
            <span className="directional-arrow is-interactive">
              →
            </span>
          }
          iconPosition="end"
        >
          {t('notFound.home')}
        </Button>

        <BrandWatermark className="not-found__watermark" />
      </section>
    </main>
  )
}

export default NotFoundRoute
