// The six Insights categories. Used by the content schema and the article layouts.
export const categories = [
  'Business Systems',
  'Software & Technology',
  'Digital Strategy',
  'Branding & Design',
  'AI & Automation',
  'Research & Perspectives',
] as const

export type Category = (typeof categories)[number]