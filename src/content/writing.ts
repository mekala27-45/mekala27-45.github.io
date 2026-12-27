import type { PlannedPost } from './schema'

export const writingTitle = 'Engineering case studies'
export const writingSummary =
  'A collection of engineering projects and open source fixes focused on reliable ML training, tool schemas, and document chunking.'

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
