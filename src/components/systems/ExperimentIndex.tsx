'use client'

import { useState } from 'react'

const demos = [
  {
    name: 'EdgeVision',
    topic: 'AI & ML',
    task: 'Drag across the cat photo and see what the model calls it at 14 × 14.',
    href: 'https://mekala27-45.github.io/edge-vision/',
  },
  {
    name: 'MCP Retry Lab',
    topic: 'Systems',
    task: 'Replay a booking after the confirmation disappears.',
    href: 'https://mekala27-45.github.io/mcp-retry-lab/',
  },
  {
    name: 'Hopmark',
    topic: 'Systems',
    task: 'Find the network delay that a fixed alert rule missed.',
    href: 'https://mekala27-45.github.io/hopmark/',
  },
  {
    name: 'Northstar SQL checks',
    topic: 'Data & SQL',
    task: 'Find the join that counts a payment twice.',
    href: 'https://mekala27-45.github.io/northstar/sql-check/',
  },
  {
    name: 'DataTrust SQL',
    topic: 'Data & SQL',
    task: 'Trace a $100 overstatement back to two refunds.',
    href: 'https://mekala27-45.github.io/datatrust-sql/',
  },
  {
    name: 'StreamRecovery',
    topic: 'Systems',
    task: 'Crash a payment consumer and see which balance survives.',
    href: 'https://mekala27-45.github.io/stream-recovery/',
  },
  {
    name: 'Two-database recovery',
    topic: 'Systems',
    task: 'Replay three crashes and trace the extra $75 in the ledger.',
    href: 'https://mekala27-45.github.io/stream-recovery/dual-store/#repeat_crash',
  },
  {
    name: 'FrameFind',
    topic: 'AI & ML',
    task: 'Find a duplicate bug report, then try an outdated screenshot.',
    href: 'https://mekala27-45.github.io/engineering-lab/2026-12-19-framefind/',
  },
  {
    name: 'Pagebound',
    topic: 'AI & ML',
    task: 'Choose the right total from two readings of a receipt.',
    href: '/writing/pagebound-receipt-totals#receipt-review',
  },
  {
    name: 'Sheetwise',
    topic: 'Data & SQL',
    task: 'Trace a sales total to its source cells, then edit a value and check the result.',
    href: 'https://mekala27-45.github.io/sheetwise/',
  },
  {
    name: 'MetricQuery',
    topic: 'Data & SQL',
    task: 'Ask for revenue by region and inspect the SQL behind the answer.',
    href: 'https://mekala27-45.github.io/metricquery/',
  },
  {
    name: 'Funnelpath',
    topic: 'Data & SQL',
    task: 'Compare Free and Pro conversions after shortening the purchase window to six hours.',
    href: 'https://mekala27-45.github.io/funnelpath/',
  },
  {
    name: 'ActionLedger',
    topic: 'Operations',
    task: 'Resolve conflicting owners in meeting notes and review the follow-up draft.',
    href: 'https://mekala27-45.github.io/actionledger/',
  },
  {
    name: 'Gatefold',
    topic: 'Operations',
    task: 'Assign airport gates, then replay a late arrival to see which flights lose a gate.',
    href: 'https://mekala27-45.github.io/turnaround/gatefold.html',
  },
  {
    name: 'Agent map',
    topic: 'AI & ML',
    task: 'Trace an error through two handoffs to the test runner in Trajectory.',
    href: 'https://mekala27-45.github.io/trajectory/agents/',
  },
  {
    name: 'Bookline',
    topic: 'Operations',
    task: 'Move an appointment from Tuesday to Thursday and see when the old slot reopens.',
    href: 'https://mekala27-45.github.io/bookline/',
  },
  {
    name: 'RepoPilot',
    topic: 'Systems',
    task: 'Inspect a Rust test patch and try applying it before approval.',
    href: 'https://mekala27-45.github.io/repopilot/',
  },
  {
    name: 'DocCite',
    topic: 'AI & ML',
    task: 'Ask a handbook question and jump to the exact passage behind each answer.',
    href: 'https://mekala27-45.github.io/doccite/',
  },
  {
    name: 'Sourcebrief',
    topic: 'Data & SQL',
    task: 'Remove the retailer listing and see why two conflicting prices become one.',
    href: 'https://mekala27-45.github.io/sourcebrief/',
  },
  {
    name: 'Draftdesk',
    topic: 'Operations',
    task: 'Edit a sample reply and see which unsupported amounts block approval.',
    href: 'https://mekala27-45.github.io/draftdesk/',
  },
  {
    name: 'Ragwatch',
    topic: 'AI & ML',
    task: 'Test a quality threshold on paired retrieval runs and inspect the failing cases.',
    href: 'https://mekala27-45.github.io/ragwatch/',
  },
]

const topics = ['All demos', 'AI & ML', 'Data & SQL', 'Systems', 'Operations']

export function ExperimentIndex() {
  const [topic, setTopic] = useState(topics[0])
  const [query, setQuery] = useState('')
  const words = query.toLowerCase().trim().split(/\s+/)
  const shown = demos.filter((demo) => {
    if (topic !== topics[0] && demo.topic !== topic) return false
    const text = [demo.name, demo.task, demo.topic].join(' ').toLowerCase()
    return words.every((word) => text.includes(word))
  })

  return (
    <section
      id="experiments"
      aria-labelledby="experiment-title"
      className="border-edge mt-10 border-t pt-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 id="experiment-title" className="text-ink font-display text-2xl font-semibold">
          Try an experiment
        </h3>
        <div role="group" aria-label="Filter experiments" className="flex flex-wrap gap-1">
          {topics.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === topic}
              onClick={() => setTopic(name)}
              className="text-ink-2 hover:text-accent aria-pressed:border-accent aria-pressed:text-accent min-h-11 border-b-2 border-transparent px-3 text-sm font-medium"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 mb-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <input
          type="search"
          aria-label="Search demos by project or task"
          placeholder="Search demos by project or task"
          className="border-edge text-ink min-h-11 w-full border bg-transparent px-3 sm:w-80"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p role="status" className="text-ink-2 text-sm">
          Showing {shown.length} of {demos.length} demos
        </p>
        {(query || topic !== topics[0]) && (
          <button
            type="button"
            className="text-accent min-h-11 text-sm underline underline-offset-4"
            onClick={() => {
              setQuery('')
              setTopic(topics[0])
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {!shown.length && (
        <p className="text-ink-2 py-4">No matching demos. Try another task or clear the filters.</p>
      )}
      <ul className="border-edge divide-edge divide-y border-y">
        {shown.map(({ name, task, href }) => (
          <li key={name}>
            <a
              href={href}
              className="group hover:bg-sunken grid min-h-11 grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-4 sm:grid-cols-[13rem_1fr_auto] sm:px-3"
            >
              <span className="text-accent font-semibold group-hover:underline">{name}</span>
              <span className="text-ink-2 col-start-1 text-sm leading-relaxed sm:col-start-2">
                {task}
              </span>
              <span aria-hidden className="text-accent col-start-2 row-start-1 sm:col-start-3">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
