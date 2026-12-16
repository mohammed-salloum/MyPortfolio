
import {
  index,
  route,
  type RouteConfig,
} from '@react-router/dev/routes'

export default [
  // Root URL
  index('./routes/root-redirect.tsx'),

  // Localized application routes
  route(':locale', './routes/locale-layout.tsx', [
    index('./routes/home.tsx'),
    route('about', './routes/about.tsx'),
    route('contact', './routes/contact.tsx'),
  ]),

  // Unknown routes
  route('*', './routes/not-found.tsx'),
] satisfies RouteConfig
