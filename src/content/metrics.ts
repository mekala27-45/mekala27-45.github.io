import changes from './merged.json'
import type { Metric } from './schema'

function metric(value: string, label: string, tone: Metric['tone'] = 'accent'): Metric {
  return { value, label, countTo: null, prefix: '', suffix: '', decimals: 0, tone }
}

export const mergedCount = changes.length
export const repositoryCount = new Set(changes.map((change) => change.repo)).size

// Public portfolio results. Each figure has a link to its source on the home page.
export const heroMetrics: Metric[] = [
  metric(String(mergedCount), 'Merged open source PRs', 'warm'),
  metric(String(repositoryCount), 'External repositories'),
  metric('99,433', 'Orders in Northstar'),
  metric('120', 'Coding agent runs'),
]

export const evaluationMetrics: Metric[] = [
  metric('5', 'Language models'),
  metric('12', 'Coding tasks'),
  metric('70 / 120', 'Runs that passed'),
  metric('29 / 70', 'Passing runs with invalid tool calls', 'warm'),
]
