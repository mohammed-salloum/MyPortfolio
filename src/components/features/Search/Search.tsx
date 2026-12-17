
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'

import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'

import type { FuseResult } from 'fuse.js'

import { createSearchData } from '../../../data/searchData'
import useSearch from '../../../hooks/useSearch'
import type {
  SearchCategory,
  SearchItem,
} from '../../../utils/searchConfig'

import Button from '../../ui/Button/Button'

import './Search.css'

/* =========================
   Category Labels
========================= */

// Fallback labels used when a category translation is unavailable.
const categoryLabels: Record<SearchCategory, string> = {
  page: 'Page',
  section: 'Section',
  skill: 'Skill',
  service: 'Service',
  project: 'Project',
  experience: 'Experience',
  education: 'Education',
  language: 'Language',
  softSkill: 'Soft Skill',
  contact: 'Contact',
}

/* =========================
   Focus Management
========================= */

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'input:not([type="hidden"]):not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'button:not([disabled])',
  'iframe',
  'object',
  'embed',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

/**
 * Returns visible, enabled, and accessible focusable elements.
 */
function getFocusableElements(
  container: HTMLElement,
): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((element) => {
    const isHidden =
      element.hidden ||
      element.getAttribute('aria-hidden') === 'true' ||
      element.closest('[inert], [aria-hidden="true"]') !== null

    const isDisabled =
      element.matches(':disabled') ||
      element.getAttribute('aria-disabled') === 'true'

    const isInvisible =
      element.getClientRects().length === 0 ||
      window.getComputedStyle(element).visibility === 'hidden'

    return !isHidden && !isDisabled && !isInvisible
  })
}

/* =========================
   Component
========================= */

/**
 * Provides an accessible portfolio search dialog
 * with keyboard navigation and localized results.
 */
function Search(): React.JSX.Element {
  const { t } = useTranslation()
  const { locale = 'en' } = useParams<{ locale: string }>()

  const navigate = useNavigate()

  /* =========================
     State
  ========================= */

  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')

  // Stores the active result together with the search state it belongs to.
  const [activeResult, setActiveResult] = useState({
    query: '',
    resultCount: 0,
    index: 0,
  })

  /* =========================
     Refs
  ========================= */

  const triggerRef = useRef<
    HTMLButtonElement | HTMLAnchorElement
  >(null)

  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLElement>(null)
  const resultsContainerRef = useRef<HTMLDivElement>(null)

  // Tracks whether the dialog was previously open.
  const wasOpenRef = useRef(false)

  /* =========================
     IDs
  ========================= */

  const searchId = useId()
  const listboxId = `${searchId}-results`

  /* =========================
     Platform Detection
  ========================= */

  // Detects Apple devices for the keyboard shortcut hint.
  const isMac =
    typeof navigator !== 'undefined' &&
    /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent)

  /* =========================
     Search Data
  ========================= */

  const searchItems = useMemo(
    () => createSearchData({ t }),
    [t],
  )

  const {
    results,
    isDebouncing,
    hasQuery,
    hasResults,
  } = useSearch({
    items: searchItems,
    query,
  })

  const showResults = hasResults && !isDebouncing

  // Uses index zero whenever the query or result count changes.
  const activeIndex =
    activeResult.query === query &&
    activeResult.resultCount === results.length
      ? Math.min(activeResult.index, Math.max(results.length - 1, 0))
      : 0

  // Updates the active result without synchronously setting state in an effect.
  const updateActiveIndex = useCallback(
    (nextIndex: number | ((current: number) => number)): void => {
      setActiveResult((previous) => {
        const currentIndex =
          previous.query === query &&
          previous.resultCount === results.length
            ? previous.index
            : 0

        const index =
          typeof nextIndex === 'function'
            ? nextIndex(currentIndex)
            : nextIndex

        return {
          query,
          resultCount: results.length,
          index,
        }
      })
    },
    [query, results.length],
  )

  /* =========================
     Open / Close
  ========================= */

  const openSearch = useCallback((): void => {
    setQuery('')
    setActiveResult({
      query: '',
      resultCount: 0,
      index: 0,
    })
    setIsOpen(true)
  }, [])

  const closeSearch = useCallback((): void => {
    setIsOpen(false)
    setQuery('')
    setActiveResult({
      query: '',
      resultCount: 0,
      index: 0,
    })
  }, [])

  /* =========================
     Focus Management
  ========================= */

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true

      inputRef.current?.focus({ preventScroll: true })

      return
    }

    if (wasOpenRef.current) {
      triggerRef.current?.focus({ preventScroll: true })
      wasOpenRef.current = false
    }
  }, [isOpen])

  /* =========================
     Body Scroll Lock
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const originalOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [isOpen])

  /* =========================
     Focus Trap
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const dialog = dialogRef.current

    if (!dialog) return

    const focusInitialElement = (): void => {
      const focusableElements = getFocusableElements(dialog)

      const initialElement =
        inputRef.current && focusableElements.includes(inputRef.current)
          ? inputRef.current
          : focusableElements[0]

      if (initialElement) {
        initialElement.focus({ preventScroll: true })
      } else {
        dialog.focus({ preventScroll: true })
      }
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Tab') return

      const focusableElements = getFocusableElements(dialog)

      if (focusableElements.length === 0) {
        event.preventDefault()
        dialog.focus({ preventScroll: true })
        return
      }

      const firstElement = focusableElements[0]
      const lastElement =
        focusableElements[focusableElements.length - 1]

      const activeElement = document.activeElement

      const focusIsInsideDialog =
        activeElement instanceof Node &&
        dialog.contains(activeElement)

      if (!focusIsInsideDialog) {
        event.preventDefault()

        if (event.shiftKey) {
          lastElement.focus({ preventScroll: true })
        } else {
          firstElement.focus({ preventScroll: true })
        }

        return
      }

      if (
        event.shiftKey &&
        (activeElement === firstElement || activeElement === dialog)
      ) {
        event.preventDefault()
        lastElement.focus({ preventScroll: true })
        return
      }

      if (
        !event.shiftKey &&
        activeElement === lastElement
      ) {
        event.preventDefault()
        firstElement.focus({ preventScroll: true })
      }
    }

    const handleFocusIn = (event: FocusEvent): void => {
      const target = event.target

      if (!(target instanceof Node)) return
      if (dialog.contains(target)) return

      focusInitialElement()
    }

    document.addEventListener('keydown', handleKeyDown, true)
    document.addEventListener('focusin', handleFocusIn)

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true)
      document.removeEventListener('focusin', handleFocusIn)
    }
  }, [isOpen])

  /* =========================
     Keyboard Shortcuts
  ========================= */

  useEffect(() => {
    const handleGlobalKeyDown = (
      event: KeyboardEvent,
    ): void => {
      const isSearchShortcut =
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        !event.shiftKey &&
        event.code === 'KeyK'

      if (isSearchShortcut) {
        event.preventDefault()

        if (!isOpen) {
          openSearch()
        }

        return
      }

      if (event.key === 'Escape' && isOpen) {
        event.preventDefault()
        closeSearch()
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown)

    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown)
    }
  }, [isOpen, openSearch, closeSearch])

  /* =========================
     Keep Active Result Visible
  ========================= */

  useEffect(() => {
    if (!showResults) return

    const activeItem = results[activeIndex]

    if (!activeItem) return

    const container = resultsContainerRef.current

    const activeElement = document.getElementById(
      `${listboxId}-${activeItem.item.id}`,
    )

    if (!container || !activeElement) return

    // Scroll only the results container without moving the page.
    const containerRect = container.getBoundingClientRect()
    const activeRect = activeElement.getBoundingClientRect()

    if (activeRect.top < containerRect.top) {
      container.scrollTop -= containerRect.top - activeRect.top
    } else if (activeRect.bottom > containerRect.bottom) {
      container.scrollTop += activeRect.bottom - containerRect.bottom
    }
  }, [activeIndex, listboxId, results, showResults])

  /* =========================
     Navigate to Result
  ========================= */

  const selectResult = useCallback(
    (item: SearchItem): void => {
      const { destination } = item

      closeSearch()

      if (destination.type === 'page') {
        const path =
          destination.path === '/'
            ? `/${locale}`
            : `/${locale}${destination.path}`

        navigate(path)
        return
      }

      if (destination.type === 'section') {
        navigate({
          pathname: `/${locale}`,
          hash: `#${destination.hash}`,
        })
        return
      }

      if (destination.url.startsWith('mailto:')) {
        window.location.assign(destination.url)
        return
      }

      window.open(
        destination.url,
        '_blank',
        'noopener,noreferrer',
      )
    },
    [closeSearch, locale, navigate],
  )

  /* =========================
     Keyboard Navigation
  ========================= */

  const handleInputKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ): void => {
    if (event.key === 'ArrowDown') {
      if (!showResults) return

      event.preventDefault()

      updateActiveIndex((current) =>
        current >= results.length - 1
          ? 0
          : current + 1,
      )

      return
    }

    if (event.key === 'ArrowUp') {
      if (!showResults) return

      event.preventDefault()

      updateActiveIndex((current) =>
        current <= 0
          ? results.length - 1
          : current - 1,
      )

      return
    }

    if (event.key === 'Enter') {
      if (!showResults) return

      event.preventDefault()

      const selectedResult = results[activeIndex]

      if (selectedResult) {
        selectResult(selectedResult.item)
      }
    }
  }

  /* =========================
     Category Label
  ========================= */

  const getCategoryLabel = (
    category: SearchCategory,
  ): string => {
    return t(`search.categories.${category}`, {
      defaultValue: categoryLabels[category],
    })
  }

  /* =========================
     Result Rendering
  ========================= */

  const renderResult = (
    result: FuseResult<SearchItem>,
    index: number,
  ): React.JSX.Element => {
    const { item } = result
    const isActive = index === activeIndex

    return (
      <div
        key={item.id}
        id={`${listboxId}-${item.id}`}
        role="option"
        aria-selected={isActive}
        className={`search-result ${
          isActive ? 'search-result-active' : ''
        }`}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => selectResult(item)}
        onMouseEnter={() => updateActiveIndex(index)}
      >
        <span className="search-result-content">
          <span className="search-result-title">
            {item.title}
          </span>

          {item.description && (
            <span className="search-result-description">
              {item.description}
            </span>
          )}
        </span>

        <span className="search-result-meta">
          <span className="search-result-category">
            {getCategoryLabel(item.category)}
          </span>

          <i
            className="bi bi-arrow-up-left directional-arrow directional-arrow-diagonal is-interactive"
            aria-hidden="true"
          />
        </span>
      </div>
    )
  }

  /* =========================
     Render
  ========================= */

  return (
    <>
      {/* Search Trigger */}

      <Button
        ref={triggerRef}
        type="button"
        variant="custom"
        size="custom"
        className="search-trigger"
        aria-label={t('search.open', {
          defaultValue: 'Open search',
        })}
        data-tooltip={t('search.open', {
          defaultValue: 'Open search',
        })}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={openSearch}
      >
        <i className="bi bi-search" aria-hidden="true" />

        <span className="search-trigger-shortcut">
          {isMac ? '⌘ + K' : 'Ctrl + K'}
        </span>
      </Button>

      {/* Search Overlay */}

      {isOpen && (
        <div
          className="search-overlay"
          onClick={closeSearch}
        >
          <section
            ref={dialogRef}
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${searchId}-title`}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}

            <div className="search-header">
              <h2
                id={`${searchId}-title`}
                className="search-dialog-title"
              >
                {t('search.title', {
                  defaultValue: 'Search',
                })}
              </h2>

              <Button
                type="button"
                variant="custom"
                size="custom"
                className="search-close"
                aria-label={t('search.close', {
                  defaultValue: 'Close search',
                })}
                onClick={closeSearch}
              >
                <i className="bi bi-x-lg" aria-hidden="true" />
              </Button>
            </div>

            {/* Search Input */}

            <div className="search-input-wrapper">
              <i
                className="bi bi-search search-input-icon"
                aria-hidden="true"
              />

              <input
                ref={inputRef}
                type="search"
                role="combobox"
                className="search-input"
                value={query}
                placeholder={t('search.placeholder', {
                  defaultValue: 'Search pages, skills, projects...',
                })}
                aria-label={t('search.placeholder', {
                  defaultValue: 'Search pages, skills, projects...',
                })}
                aria-haspopup="listbox"
                aria-controls={
                  showResults ? listboxId : undefined
                }
                aria-expanded={showResults}
                aria-autocomplete="list"
                aria-activedescendant={
                  showResults && results[activeIndex]
                    ? `${listboxId}-${results[activeIndex].item.id}`
                    : undefined
                }
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
              />

              {/* Clears the query and restores input focus. */}

              {query && (
                <Button
                  type="button"
                  variant="custom"
                  size="custom"
                  className="search-clear"
                  aria-label={t('search.clear', {
                    defaultValue: 'Clear search',
                  })}
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus({ preventScroll: true })
                  }}
                >
                  <i className="bi bi-x-circle" aria-hidden="true" />
                </Button>
              )}
            </div>

            {/* Results */}

            <div
              ref={resultsContainerRef}
              className="search-results-container"
            >
              {isDebouncing && hasQuery && (
                <p className="search-status" role="status">
                  {t('search.searching', {
                    defaultValue: 'Searching...',
                  })}
                </p>
              )}

              {!query.trim() && (
                <p className="search-empty-message">
                  {t('search.startTyping', {
                    defaultValue: 'Start typing to search the portfolio.',
                  })}
                </p>
              )}

              {query.trim().length > 0 && !hasQuery && (
                <p className="search-empty-message">
                  {t('search.minimumCharacters', {
                    defaultValue: 'Enter at least 2 characters.',
                  })}
                </p>
              )}

              {showResults && (
                <div
                  id={listboxId}
                  className="search-results"
                  role="listbox"
                  aria-label={t('search.results', {
                    defaultValue: 'Search results',
                  })}
                >
                  {results.map(renderResult)}
                </div>
              )}

              {hasQuery &&
                !isDebouncing &&
                !hasResults && (
                  <p className="search-empty-message" role="status">
                    {t('search.noResults', {
                      defaultValue: 'No results found.',
                    })}
                  </p>
                )}
            </div>

            {/* Keyboard Hints */}

            <footer className="search-footer">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd>
                <span>
                  {t('search.navigate', {
                    defaultValue: 'Navigate',
                  })}
                </span>
              </span>

              <span>
                <kbd>Enter</kbd>
                <span>
                  {t('search.select', {
                    defaultValue: 'Select',
                  })}
                </span>
              </span>

              <span>
                <kbd>Esc</kbd>
                <span>
                  {t('search.close', {
                    defaultValue: 'Close',
                  })}
                </span>
              </span>
            </footer>
          </section>
        </div>
      )}
    </>
  )
}

export default Search