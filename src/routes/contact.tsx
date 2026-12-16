
import { isLocale } from '../constants/locales'
import {
  getSeoMeta,
  getSeoLinks,
} from '../utils/seo'

import Contact from '../pages/Contact/Contact'

/* =========================
   Contact Page SEO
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
    ...getSeoMeta(locale, 'contact'),

    ...getSeoLinks(locale, 'contact').map((link) => ({
      tagName: 'link' as const,
      ...link,
    })),
  ]
}

/* =========================
   Contact Route
========================= */

function ContactRoute(): React.JSX.Element {
  return <Contact />
}

export default ContactRoute
