
/* =========================
   Types
========================= */

// Supported contact methods.
export type ContactMethodKey =
  | 'email'
  | 'github'
  | 'linkedin'
  | 'whatsapp'
  | 'telegram'
  | 'facebook'

// Contact method configuration.
export interface ContactMethod {
  key: ContactMethodKey
  icon: string
  href: string
  external: boolean
}

/* =========================
   Email
========================= */

// Primary email contact information.
export const contactEmail = {
  address: 'mohammed.e.salloum@gmail.com',

  // Default email application.
  href: 'mailto:mohammed.e.salloum@gmail.com',

  // Open Gmail compose directly.
  gmailHref:
    'https://mail.google.com/mail/?view=cm&fs=1&to=mohammed.salloum%40gmail.com',
}

/* =========================
   Contact Methods
========================= */

// Available contact channels and their destinations.
export const contactMethods = [
  {
    key: 'email',
    icon: 'bi-envelope-at-fill',
    href: contactEmail.gmailHref,
    external: true,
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
] satisfies ContactMethod[]