
import { StrictMode, startTransition } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { HydratedRouter } from 'react-router/dom'

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>,
    {
      onRecoverableError(error, errorInfo) {
        console.group('React Hydration Diagnostic')
        console.error('Error:', error)
        console.error('Component Stack:', errorInfo.componentStack)
        console.groupEnd()
      },
    },
  )
})

// Register the Service Worker in production only.
if (
  import.meta.env.PROD &&
  'serviceWorker' in navigator
) {
  window.addEventListener(
    'load',
    () => {
      navigator.serviceWorker
        .register('/service-worker.js')
        .catch((error) => {
          console.error('Service Worker registration failed:', error)
        })
    },
    { once: true },
  )
}
