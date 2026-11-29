
export interface ContactMethod {
  key: string
  icon: string
  href: string
  external: boolean
}

export const contactEmail = {
  address: 'mohammed.e.salloum@gmail.com',
  href: 'mailto:mohammed.e.salloum@gmail.com',
}

export const contactMethods: ContactMethod[] = [
  {
    key: 'email',
    icon: 'bi-envelope-at-fill',
    href: contactEmail.href,
    external: false,
  },
  {
    key: 'github',
    icon: 'bi-github',
    href: 'https://github.com/mohammed-salloum',
    external: true,
  },
  {
    key: 'linkedin',
    icon: 'bi-linkedin',
    href: 'https://www.linkedin.com/in/mohammed-salloum-dev/',
    external: true,
  },
  {
    key: 'whatsapp',
    icon: 'bi-whatsapp',
    href: 'https://wa.me/963992366373',
    external: true,
  },
  {
    key: 'telegram',
    icon: 'bi-telegram',
    href: 'https://t.me/+963992366373',
    external: true,
  },
  {
    key: 'facebook',
    icon: 'bi-facebook',
    href: 'https://www.facebook.com/mohammed.i.salloum',
    external: true,
  },
]
