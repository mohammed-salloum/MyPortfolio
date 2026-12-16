
import { reactRouter } from '@react-router/dev/vite'
import { defineConfig, type Plugin } from 'vite'

function previewLocaleIndex(): Plugin {
  return {
    name: 'preview-locale-index',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url

        if (!url || req.method !== 'GET') {
          next()
          return
        }

        const [pathname, search] = url.split('?')

        const match = pathname.match(
          /^\/(en|ar|de)(?:\/(about|contact))?$/
        )

        if (match) {
          req.url = `${pathname}/index.html${search ? `?${search}` : ''}`
        }

        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [
    reactRouter(),
    previewLocaleIndex(),
  ],

  server: {
    open: true,
  },
})
