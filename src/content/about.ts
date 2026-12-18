import type { SpecRow } from './schema'

export const aboutParagraphs: readonly string[] = [
  'I like the part of engineering where two results disagree. A dashboard says a feature is mostly complete, but the raw data says it is nearly empty. A coding agent says it finished, but the tests say otherwise.',
  'At **Walmart**, I worked on the data and model pipelines behind retail pricing. At **Tech Mahindra**, I built tools that helped people find answers in technical documents.',
  'In my own projects I keep the test cases alongside the code. You can replay an agent’s decisions, inspect a SQL calculation or see what happens when 50 requests compete for one appointment.',
]

export const specRows: SpecRow[] = [
  { label: 'Location', values: ['Teaneck, New Jersey'] },
  { label: 'Experience', values: ['Walmart · Tech Mahindra'] },
  {
    label: 'Education',
    values: [
      'MS in Data Science, Montclair State University',
      'BTech in AI and Data Science, KL University',
    ],
  },
  { label: 'Languages', values: ['Python · SQL · TypeScript'] },
]
