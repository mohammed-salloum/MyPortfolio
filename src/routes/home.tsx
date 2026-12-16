
import { isLocale } from '../constants/locales'
import {
  getSeoMeta,
  getSeoLinks,
} from '../utils/seo'

import Home from '../pages/Home/Home'

/* =========================
   Home Page SEO
========================= */

export function meta({
  params,
}: {
  params: Record<string, string | undefined>
}) {
  const locale = isLocale(params.locale)
    ? params.locale
    : 'en'

  return [
    ...getSeoMeta(locale, 'home'),

    ...getSeoLinks(locale, 'home').map((link) => ({
      tagName: 'link' as const,
      ...link,
    })),
  ]
}

/* =========================
   Home Route
========================= */

function HomeRoute(): React.JSX.Element {
  return <Home />
}

export default HomeRoute
