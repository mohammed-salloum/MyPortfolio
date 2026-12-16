/* =========================
   Home Section Types
========================= */

export type HomeSection =
  | 'home'
  | 'skills'
  | 'services'
  | 'projects'
  | 'byTheNumbers'

export type TrackedHomeSection = Exclude<
  HomeSection,
  'home'
>

/* =========================
   Home Sections
========================= */

export const homeSections: readonly TrackedHomeSection[] = [
  'skills',
  'services',
  'projects',
  'byTheNumbers',
]

/* =========================
   Hash Utilities
========================= */

export function getHomeSectionFromHash(
  hash: string,
): HomeSection | null {
  if (!hash) return null

  let sectionId = hash.slice(1)

  try {
    sectionId = decodeURIComponent(sectionId)
  } catch {
    // Keep the original value if decoding fails.
  }

  if (sectionId === 'home') return 'home'

  return (
    homeSections.find(
      (section) => section === sectionId,
    ) ?? null
  )
}