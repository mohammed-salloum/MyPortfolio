
import type { Config } from '@react-router/dev/config'

export default {
  appDirectory: 'src',
  ssr: false,
  prerender: [
    '/',
    '/en',
    '/en/about',
    '/en/contact',
    '/ar',
    '/ar/about',
    '/ar/contact',
    '/de',
    '/de/about',
    '/de/contact',
  ],
} satisfies Config
