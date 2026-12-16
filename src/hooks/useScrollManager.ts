
import { useLayoutEffect, useRef } from 'react'

import {
  useLocation,
  useNavigationType,
} from 'react-router'

/* =========================
   Scroll Helpers
========================= */

function getSectionId(hash: string): string {
  const sectionId = hash.slice(1)

  try {
    return decodeURIComponent(sectionId)
  } catch {
    return sectionId
  }
}

function canUseSmoothScroll(): boolean {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  const userReducedMotion =
    document.documentElement.dataset.reducedMotion === 'true'

  return !prefersReducedMotion && !userReducedMotion
}

function scrollToTarget(
  hash: string,
  behavior: ScrollBehavior,
): boolean {
  if (!hash || getSectionId(hash) === 'home') {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })

    return true
  }

  const section = document.getElementById(
    getSectionId(hash),
  )

  if (!section) return false

  section.scrollIntoView({
    behavior,
    block: 'start',
  })

  return true
}

/* =========================
   Scroll Manager
========================= */

function useScrollManager(): void {
  const {
    pathname,
    hash,
    key,
    state,
  } = useLocation()

  const navigationType = useNavigationType()

  const initialLocationRef = useRef({
    pathname,
    hash,
    key,
  })

  const previousLocationRef = useRef({
    pathname,
    hash,
  })

  useLayoutEffect(() => {
    const initialLocation = initialLocationRef.current

    // Let the browser handle the initial document hash navigation.
    // This prevents React from scrolling after the page has appeared.
    if (
      initialLocation.pathname === pathname &&
      initialLocation.hash === hash &&
      initialLocation.key === key
    ) {
      return
    }

    const previousLocation = previousLocationRef.current

    previousLocationRef.current = {
      pathname,
      hash,
    }

    // Restore the exact scroll position when switching languages.
    if (
      state &&
      typeof state === 'object' &&
      'preserveScroll' in state &&
      state.preserveScroll === true
    ) {
      if (
        'scrollY' in state &&
        typeof state.scrollY === 'number'
      ) {
        window.scrollTo({
          top: state.scrollY,
          left: 0,
          behavior: 'instant',
        })
      }

      return
    }

    // Preserve the browser's native scroll restoration on Back/Forward.
    if (navigationType === 'POP') {
      return
    }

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

    let animationFrameId = 0
    let attempts = 0

    const maxAttempts = 120

    const restoreScroll = (): void => {
      const restored = scrollToTarget(hash, behavior)

      if (restored) return

      attempts += 1

      if (attempts >= maxAttempts) return

      animationFrameId = requestAnimationFrame(restoreScroll)
    }

    restoreScroll()

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [
    pathname,
    hash,
    key,
    navigationType,
    state,
  ])
}

export default useScrollManager
