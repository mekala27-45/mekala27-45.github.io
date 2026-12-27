import type { PlannedPost } from './schema'

export const writingTitle = 'Engineering case studies'
export const writingSummary =
  'Try a delivery forecast, find a missed word in a caption or compare two cutting plans. Each study explains the decision, the evidence and what could change the result.'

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
