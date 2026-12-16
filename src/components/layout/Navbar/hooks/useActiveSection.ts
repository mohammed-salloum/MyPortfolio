
import {
  useEffect,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from 'react'

import {
  getHomeSectionFromHash,
  homeSections,
  type HomeSection,
  type TrackedHomeSection,
} from '../../../../utils/homeSections'

/* =========================
   Types
========================= */

interface UseActiveSectionOptions {
  isHomePage: boolean
  pathname: string
  hash: string
}

interface ActiveSectionStore {
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => HomeSection
  setActiveSection: (section: HomeSection) => void
}

/* =========================
   Store
========================= */

function createActiveSectionStore(): ActiveSectionStore {
  let activeSection: HomeSection = 'home'

  const listeners = new Set<() => void>()

  return {
    subscribe(listener) {
      listeners.add(listener)

      return () => {
        listeners.delete(listener)
      }
    },

    getSnapshot() {
      return activeSection
    },

    setActiveSection(section) {
      if (activeSection === section) return

      activeSection = section

      listeners.forEach((listener) => {
        listener()
      })
    },
  }
}

function getServerSnapshot(): HomeSection {
  return 'home'
}

/* =========================
   Hook
========================= */

export function useActiveSection({
  isHomePage,
  pathname,
  hash,
}: UseActiveSectionOptions): HomeSection {
  const [store] = useState<ActiveSectionStore>(
    createActiveSectionStore,
  )

  const activeSection = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    getServerSnapshot,
  )

  /* =========================
     Initialize Active Section
  ========================= */

  useLayoutEffect(() => {
    if (!isHomePage) {
      store.setActiveSection('home')
      return
    }

    const root = document.documentElement

    const initialSection =
      root.dataset.initialActiveSection

    const isValidSection = (
      value: string | undefined,
    ): value is HomeSection =>
      value !== undefined &&
      ['home', ...homeSections].includes(value as HomeSection)

    const hashSection = getHomeSectionFromHash(
      hash || window.location.hash,
    )

    const nextSection = isValidSection(initialSection)
      ? initialSection
      : hashSection ?? 'home'

    store.setActiveSection(nextSection)

    delete root.dataset.initialActiveSection
  }, [isHomePage, pathname, hash, store])

  /* =========================
     Active Section Tracking
  ========================= */

  useEffect(() => {
    if (!isHomePage) return

    const sections = homeSections
      .map((id) => ({
        id,
        element: document.getElementById(id),
      }))
      .filter(
        (
          section,
        ): section is {
          id: TrackedHomeSection
          element: HTMLElement
        } => section.element instanceof HTMLElement,
      )

    if (sections.length === 0) return

    const root = document.documentElement

    const getCurrentHashSection = (): HomeSection | null =>
      getHomeSectionFromHash(
        hash || window.location.hash,
      )

    const initialHashSection = getCurrentHashSection()

    let hasUserScrollIntent =
      initialHashSection === null &&
      root.dataset.hashPending !== 'true'

    let animationFrameId = 0

    const updateActiveSection = (): void => {
      if (
        !hasUserScrollIntent ||
        root.dataset.hashPending === 'true'
      ) {
        return
      }

      const activationLine = Math.min(
        window.innerHeight * 0.38,
        280,
      )

      let currentSection: HomeSection = 'home'
      let currentSectionTop = Number.NEGATIVE_INFINITY

      for (const section of sections) {
        const sectionTop =
          section.element.getBoundingClientRect().top

        if (
          sectionTop <= activationLine &&
          sectionTop > currentSectionTop
        ) {
          currentSection = section.id
          currentSectionTop = sectionTop
        }
      }

      const isAtPageBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2

      if (isAtPageBottom) {
        currentSection = sections[sections.length - 1].id
      }

      store.setActiveSection(currentSection)
    }

    const scheduleActiveSectionUpdate = (): void => {
      if (
        root.dataset.hashPending === 'true' ||
        !hasUserScrollIntent ||
        animationFrameId
      ) {
        return
      }

      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = 0
        updateActiveSection()
      })
    }

    const enableScrollTracking = (): void => {
      if (hasUserScrollIntent) return

      hasUserScrollIntent = true
      scheduleActiveSectionUpdate()
    }

    const handlePointerDown = (
      event: PointerEvent,
    ): void => {
      const target = event.target

      if (
        target instanceof Element &&
        target.closest('.site-navbar')
      ) {
        return
      }

      enableScrollTracking()
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      const scrollKeys = [
        'ArrowDown',
        'ArrowUp',
        'PageDown',
        'PageUp',
        'Home',
        'End',
        ' ',
      ]

      if (!scrollKeys.includes(event.key)) return

      enableScrollTracking()
    }

    const observer = new MutationObserver(() => {
      if (root.dataset.hashPending === 'true') return

      observer.disconnect()

      const restoredHashSection = getCurrentHashSection()

      if (!hasUserScrollIntent && restoredHashSection) {
        store.setActiveSection(restoredHashSection)
      }

      if (hasUserScrollIntent) {
        scheduleActiveSectionUpdate()
      }
    })

    window.addEventListener(
      'scroll',
      scheduleActiveSectionUpdate,
      { passive: true },
    )

    window.addEventListener(
      'resize',
      scheduleActiveSectionUpdate,
    )

    window.addEventListener(
      'wheel',
      enableScrollTracking,
      { passive: true },
    )

    window.addEventListener(
      'touchstart',
      enableScrollTracking,
      { passive: true },
    )

    window.addEventListener(
      'pointerdown',
      handlePointerDown,
      { passive: true },
    )

    window.addEventListener(
      'keydown',
      handleKeyDown,
    )

    if (root.dataset.hashPending === 'true') {
      observer.observe(root, {
        attributes: true,
        attributeFilter: ['data-hash-pending'],
      })
    } else if (hasUserScrollIntent) {
      scheduleActiveSectionUpdate()
    }

    return () => {
      window.removeEventListener(
        'scroll',
        scheduleActiveSectionUpdate,
      )

      window.removeEventListener(
        'resize',
        scheduleActiveSectionUpdate,
      )

      window.removeEventListener(
        'wheel',
        enableScrollTracking,
      )

      window.removeEventListener(
        'touchstart',
        enableScrollTracking,
      )

      window.removeEventListener(
        'pointerdown',
        handlePointerDown,
      )

      window.removeEventListener(
        'keydown',
        handleKeyDown,
      )

      observer.disconnect()

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId)
      }
    }
  }, [isHomePage, pathname, hash, store])

  return activeSection
}
