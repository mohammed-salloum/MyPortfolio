
import type { IFuseOptions } from 'fuse.js'

/* =========================
   Search Types
========================= */

export type SearchCategory =
  | 'page'
  | 'section'
  | 'skill'
  | 'service'
  | 'project'
  | 'experience'
  | 'education'
  | 'language'
  | 'softSkill'
  | 'contact'

export type SearchDestination =
  | {
      type: 'page'
      path: string
    }
  | {
      type: 'section'
      hash: string
    }
  | {
      type: 'external'
      url: string
    }

export interface SearchItem {
  id: string
  title: string
  description: string
  category: SearchCategory
  keywords: string[]
  destination: SearchDestination
}

/* =========================
   Search Configuration
========================= */

export const searchConfig = {
  minQueryLength: 2,
  maxResults: 8,
  debounceDelay: 150,

  fuse: {
    includeScore: true,
    includeMatches: true,
    shouldSort: true,

    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,

    keys: [
      {
        name: 'title',
        weight: 0.45,
      },
      {
        name: 'keywords',
        weight: 0.35,
      },
      {
        name: 'description',
        weight: 0.15,
      },
      {
        name: 'category',
        weight: 0.05,
      },
    ],
  } satisfies IFuseOptions<SearchItem>,
} as const
