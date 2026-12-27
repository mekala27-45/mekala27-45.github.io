import type { PlannedPost } from './schema'

export const writingTitle = 'Engineering case studies'
export const writingSummary =
  'Choose which predictions to review, compare screenshot search results and trace a missed data alert. Each case study links to the code and a way to check the result.'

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
