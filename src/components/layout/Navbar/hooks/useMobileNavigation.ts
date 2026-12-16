
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

interface UseMobileNavigationOptions {
  pathname: string
  hash: string
  onBreakpointChange?: () => void
}

export function useMobileNavigation({
  pathname,
  hash,
  onBreakpointChange,
}: UseMobileNavigationOptions) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleRef = useRef<
    HTMLButtonElement | HTMLAnchorElement
  >(null)

  const mobileNavigationRef = useRef<HTMLDivElement>(null)

  const wasOpenRef = useRef(false)

  const closeMenu = useCallback((): void => {
    setIsOpen(false)
  }, [])

  const toggleMenu = useCallback((): void => {
    setIsOpen((previous) => !previous)
  }, [])

  /* =========================
     Focus Management
  ========================= */

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true

      const firstLink =
        mobileNavigationRef.current?.querySelector<HTMLElement>(
          'a[href]',
        )

      firstLink?.focus()

      return
    }

    if (wasOpenRef.current) {
      toggleRef.current?.focus()
      wasOpenRef.current = false
    }
  }, [isOpen])

  /* =========================
     Responsive Breakpoint
  ========================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(min-width: 769px)',
    )

    const handleBreakpointChange = (
      event: MediaQueryListEvent,
    ): void => {
      if (!event.matches) return

      wasOpenRef.current = false
      closeMenu()
      onBreakpointChange?.()
    }

    mediaQuery.addEventListener(
      'change',
      handleBreakpointChange,
    )

    return () => {
      mediaQuery.removeEventListener(
        'change',
        handleBreakpointChange,
      )
    }
  }, [closeMenu, onBreakpointChange])

  /* =========================
     Close Menu On Navigation
  ========================= */

  useEffect(() => {
    const animationFrameId = window.requestAnimationFrame(() => {
      closeMenu()
    })

    return () => {
      window.cancelAnimationFrame(animationFrameId)
    }
  }, [pathname, hash, closeMenu])

  /* =========================
     Keyboard Support
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu()
        return
      }

      if (event.key !== 'Tab') return

      const navigation = mobileNavigationRef.current

      if (!navigation) return

      const focusableElements =
        navigation.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )

      const firstElement = focusableElements[0]

      const lastElement =
        focusableElements[focusableElements.length - 1]

      if (!firstElement || !lastElement) return

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault()
        lastElement.focus()
        return
      }

      if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault()
        firstElement.focus()
        return
      }

      if (!navigation.contains(document.activeElement)) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closeMenu])

  /* =========================
     Body Scroll Lock
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  return {
    isOpen,
    toggleRef,
    mobileNavigationRef,
    closeMenu,
    toggleMenu,
  }
}
