
import { useEffect } from 'react'

export default function ConnectivityFavicon(): null {
  useEffect(() => {
    const icons = document.querySelectorAll<HTMLLinkElement>(
      'link[data-connectivity-icon]',
    )

    if (!icons.length) return

    let controller: AbortController | null = null
    let disposed = false

    function setOffline(offline: boolean) {
      icons.forEach((icon) => {
        const target = offline
          ? icon.dataset.offlineHref
          : icon.dataset.onlineHref

        if (target && icon.getAttribute('href') !== target) {
          icon.setAttribute('href', target)
        }
      })
    }

    async function checkConnection() {
      if (
        disposed ||
        document.visibilityState !== 'visible'
      ) {
        return
      }

      if (!navigator.onLine) {
        controller?.abort()
        controller = null
        setOffline(true)
        return
      }

      controller?.abort()

      const currentController = new AbortController()
      controller = currentController

      let timedOut = false

      const timeoutId = window.setTimeout(() => {
        timedOut = true
        currentController.abort()
      }, 4000)

      try {
        const response = await fetch(
          `/connectivity.txt?check=${Date.now()}`,
          {
            method: 'GET',
            cache: 'no-store',
            credentials: 'same-origin',
            signal: currentController.signal,
          },
        )

        const result = await response.text()

        if (
          !disposed &&
          document.visibilityState === 'visible' &&
          controller === currentController
        ) {
          setOffline(!response.ok || result.trim() !== 'ok')
        }
      } catch {
        if (
          !disposed &&
          document.visibilityState === 'visible' &&
          controller === currentController &&
          (timedOut || !currentController.signal.aborted)
        ) {
          setOffline(true)
        }
      } finally {
        window.clearTimeout(timeoutId)

        if (controller === currentController) {
          controller = null
        }
      }
    }

    function handleOffline() {
      controller?.abort()
      controller = null
      setOffline(true)
    }

    function handleOnline() {
      void checkConnection()
    }

    function handleVisibilityChange() {
      if (document.visibilityState === 'visible') {
        void checkConnection()
      } else {
        controller?.abort()
        controller = null
      }
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    document.addEventListener(
      'visibilitychange',
      handleVisibilityChange,
    )

    void checkConnection()

    const interval = window.setInterval(() => {
      void checkConnection()
    }, 30_000)

    return () => {
      disposed = true
      window.clearInterval(interval)

      controller?.abort()
      controller = null

      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)

      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange,
      )
    }
  }, [])

  return null
}