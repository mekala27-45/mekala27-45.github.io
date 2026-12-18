import type { PlannedPost } from './schema'

export const writingTitle = 'Engineering notes'
export const writingSummary =
  'I write about the tests behind my projects, what they caught and what I would check next.'

// Published titles and descriptions come from the MDX frontmatter.
export const plannedPosts: PlannedPost[] = []

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}
