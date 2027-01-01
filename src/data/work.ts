// Vocabulary and settings for the Our Work system.

export const workCategories = [
  'Software & Development',
  'Branding & Design',
  'Digital Experiences',
  'Business Systems',
  'Collaborations',
] as const

export const relationships = [
  'Direct Engagement',
  'Collaborative Project',
  'Engineering Contribution',
  'Independent Project',
  'Event / Initiative',
] as const

export type WorkCategory = (typeof workCategories)[number]
export type Relationship = (typeof relationships)[number]

export const workConfig: {
  // Set this to override the archive date label, for example '2024—2027'.
  // Left empty, it is worked out from the verified years on published projects.
  archiveRange?: string
} = {}

// 'Software & Development' becomes 'software-and-development' for URLs
export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}