
import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import Fuse, {
  type IFuseOptions,
  type FuseResult,
} from 'fuse.js'

import type { SearchItem } from '../utils/searchConfig'
import { searchConfig } from '../utils/searchConfig'

/* =========================
   Types
========================= */

interface UseSearchResult {
  results: FuseResult<SearchItem>[]
  isDebouncing: boolean
  hasQuery: boolean
  hasResults: boolean
}

interface UseSearchOptions {
  items: SearchItem[]
  query: string
}

/* =========================
   Hook
========================= */

function useSearch({
  items,
  query,
}: UseSearchOptions): UseSearchResult {
  const [debouncedQuery, setDebouncedQuery] = useState('')

  /* =========================
     Normalize Query
  ========================= */

  const normalizedQuery = query.trim()

  const hasQuery =
    normalizedQuery.length >= searchConfig.minQueryLength

  /* =========================
     Create Fuse Instance
  ========================= */

  const fuse = useMemo(
    () =>
      new Fuse<SearchItem>(
        items,
        searchConfig.fuse as IFuseOptions<SearchItem>,
      ),
    [items],
  )

  /* =========================
     Debounce Search
  ========================= */

  useEffect(() => {
    if (!hasQuery) {
      setDebouncedQuery('')
      return
    }

    const timeoutId = window.setTimeout(() => {
      setDebouncedQuery(normalizedQuery)
    }, searchConfig.debounceDelay)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [normalizedQuery, hasQuery])

  /* =========================
     Search Results
  ========================= */

  const isDebouncing =
    hasQuery && normalizedQuery !== debouncedQuery

  const results = useMemo(() => {
    if (
      !hasQuery ||
      isDebouncing ||
      !debouncedQuery
    ) {
      return []
    }

    return fuse
      .search(debouncedQuery)
      .slice(0, searchConfig.maxResults)
  }, [
    fuse,
    debouncedQuery,
    hasQuery,
    isDebouncing,
  ])

  /* =========================
     Return
  ========================= */

  return {
    results,
    isDebouncing,
    hasQuery,
    hasResults: results.length > 0,
  }
}

export default useSearch
