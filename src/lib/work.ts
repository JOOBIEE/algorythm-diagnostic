import { getCollection, type CollectionEntry } from 'astro:content'
import { workConfig } from '../data/work'

export type Work = CollectionEntry<'work'>

// Drafts appear in development only. The live site shows published projects.
// Unlisted projects have a page but stay out of the archive and the homepage.
export async function getProjects(options: { includeUnlisted?: boolean } = {}): Promise<Work[]> {
  const entries = await getCollection('work', ({ data }) => {
    const visible = import.meta.env.DEV || data.status === 'published'
    const listed = options.includeUnlisted || data.listed
    return visible && listed
  })
  return entries.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  )
}

export function displayName(project: Work): string {
  if (project.data.confidential) return 'Confidential engagement'
  return project.data.clientName ?? project.data.title
}

export function projectHref(project: Work): string {
  return `/work/${project.id}`
}

// Splits a multi-paragraph text field into paragraphs
export function paragraphs(text: string | undefined): string[] {
  return (text ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
}

// Used by the archive and project pages in the next steps
export function archiveRange(projects: Work[]): string | undefined {
  if (workConfig.archiveRange) return workConfig.archiveRange
  const years = projects.map((p) => p.data.year).filter((y): y is number => typeof y === 'number')
  if (years.length === 0) return undefined
  const min = Math.min(...years)
  const max = Math.max(...years)
  return min === max ? String(min) : `${min}—${max}`
}

export function getRelated(project: Work, all: Work[], limit = 3): Work[] {
  const others = all.filter((p) => p.id !== project.id)
  const explicit = project.data.related
    .map((id) => others.find((p) => p.id === id))
    .filter((p): p is Work => Boolean(p))
  const shared = others.filter(
    (p) =>
      !explicit.includes(p) && p.data.categories.some((c) => project.data.categories.includes(c)),
  )
  const rest = others.filter((p) => !explicit.includes(p) && !shared.includes(p))
  return [...explicit, ...shared, ...rest].slice(0, limit)
}