
import { isLocale } from '../constants/locales'
import {
  getSeoMeta,
  getSeoLinks,
} from '../utils/seo'

import About from '../pages/About/About'

/* =========================
   About Page SEO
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
    ...getSeoMeta(locale, 'about'),

    ...getSeoLinks(locale, 'about').map((link) => ({
      tagName: 'link' as const,
      ...link,
    })),
  ]
}

/* =========================
   About Route
========================= */

function AboutRoute(): React.JSX.Element {
  return <About />
}

export default AboutRoute
