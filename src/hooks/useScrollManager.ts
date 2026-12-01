
import { useEffect, useRef } from 'react'
import {
  useLocation,
  useNavigationType,
} from 'react-router-dom'

/* =========================
   Scroll Helpers
========================= */

/**
 * Decodes a URL hash safely.
 * Returns the original value if decoding fails.
 */
function getSectionId(hash: string): string {
  const sectionId = hash.slice(1)

  try {
    return decodeURIComponent(sectionId)
  } catch {
    return sectionId
  }
}

/**
 * Checks whether smooth scrolling is allowed.
 */
function canUseSmoothScroll(): boolean {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  const userReducedMotion =
    document.documentElement.dataset.reducedMotion === 'true'

  return !prefersReducedMotion && !userReducedMotion
}

/**
 * Scrolls to the requested target using the selected behavior.
 */
function scrollToTarget(
  hash: string,
  behavior: ScrollBehavior,
): void {
  if (hash) {
    const sectionId = getSectionId(hash)

    // The home section represents the top of the page.
    if (sectionId === 'home') {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant',
      })

      return
    }

    const section = document.getElementById(sectionId)

    if (section) {
      section.scrollIntoView({
        behavior,
        block: 'start',
      })

      return
    }
  }

  // Start at the top when no valid section target exists.
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'instant',
  })
}

/* =========================
   Scroll Manager Hook
========================= */

function useScrollManager(): void {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()

  const previousLocationRef = useRef({
    pathname,
    hash,
  })

  useEffect(() => {
    const previousLocation = previousLocationRef.current

    const isSamePageHashNavigation =
      previousLocation.pathname === pathname &&
      previousLocation.hash !== hash &&
      Boolean(hash) &&
      hash !== '#home' &&
      navigationType === 'PUSH'

    const behavior: ScrollBehavior =
      isSamePageHashNavigation && canUseSmoothScroll()
        ? 'smooth'
        : 'instant'

    previousLocationRef.current = {
      pathname,
      hash,
    }

    let firstFrame = 0
    let secondFrame = 0

    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        scrollToTarget(hash, behavior)
      })
    })

    return () => {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(secondFrame)
    }
  }, [pathname, hash, key, navigationType])
}

export default useScrollManager
