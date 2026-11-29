
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/* =========================
   Scroll Manager
========================= */

function useScrollManager(): void {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    let firstFrame = 0
    let secondFrame = 0

    const scrollToTarget = () => {
      if (hash) {
        let sectionId: string

        try {
          sectionId = decodeURIComponent(hash.slice(1))
        } catch {
          sectionId = hash.slice(1)
        }

        if (sectionId === 'home') {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'auto',
          })

          return
        }

        const section = document.getElementById(sectionId)

        if (section) {
          section.scrollIntoView({
            behavior: 'auto',
            block: 'start',
          })

          return
        }
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto',
      })
    }

    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(scrollToTarget)
    })

    return () => {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(secondFrame)
    }
  }, [pathname, hash, key])
}

export default useScrollManager
