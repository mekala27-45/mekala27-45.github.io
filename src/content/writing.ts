import type { PlannedPost } from './schema'

export const writingTitle = 'Engineering case studies'
export const writingSummary =
  'Three recent investigations into missing data, a failed connection and conflicting receipt totals. Each includes the code and a way to reproduce the result.'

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
