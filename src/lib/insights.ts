import { getCollection, type CollectionEntry } from 'astro:content'

export type Insight = CollectionEntry<'insights'>

// Drafts show in development only. The live site never includes them.
export async function getInsights(): Promise<Insight[]> {
  const entries = await getCollection('insights', ({ data }) => import.meta.env.DEV || !data.draft)
  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
}

export function readingMinutes(entry: Insight): number {
  const words = (entry.body ?? '').trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 220))
}

// UTC avoids the date shifting by a day depending on the server's time zone
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}