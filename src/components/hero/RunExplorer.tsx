'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const results = [
  { label: 'Passed without invalid calls', count: 41, fill: 'bg-success' },
  { label: 'Passed with invalid calls', count: 29, fill: 'bg-warm' },
  { label: 'Did not pass', count: 50, fill: 'bg-edge-control' },
]

export function RunExplorer() {
  const [detail, setDetail] = useState(true)
  const groups = detail
    ? results
    : [
        { label: 'Passed', count: 70, fill: 'bg-success' },
        { label: 'Did not pass', count: 50, fill: 'bg-edge-control' },
      ]

  return (
    <section
      aria-labelledby="run-heading"
      className="lit min-w-0 rounded-[var(--radius-card)] p-5 sm:p-7"
    >
      <p className="label">Trajectory · 120 recorded runs</p>
      <h2
        id="run-heading"
        className="font-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        What did the pass rate miss?
      </h2>
      <div
        role="group"
        aria-label="Group agent runs"
        className="border-edge mt-5 flex rounded-full border p-1"
      >
        {['Pass or fail', 'Tool errors'].map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={detail === (i === 1)}
            onClick={() => setDetail(i === 1)}
            className="text-ink-2 hover:text-ink aria-pressed:bg-accent aria-pressed:text-canvas min-h-11 flex-1 rounded-full px-2 text-sm font-medium transition-colors"
          >
            {label}
          </button>
        ))}
      </div>
      <div
        className="my-5 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[clamp(3px,0.42vw,7px)]"
        aria-hidden="true"
      >
        {groups
          .flatMap(({ count, fill }) => Array.from({ length: count }, () => fill))
          .map((fill, index) => (
            <span
              key={index}
              className={`aspect-square max-h-5 rounded-[3px] transition-colors ${fill}`}
            />
          ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="min-h-24">
        {groups.map(({ label, count, fill }) => (
          <div key={label} className="text-ink-2 flex items-center gap-2 py-1 text-sm">
            <span aria-hidden className={`size-2 shrink-0 rounded-sm ${fill}`} />
            <span>{label}</span>
            <span className="text-ink mono ml-auto">{count}</span>
          </div>
        ))}
      </div>
      <Link
        href="/writing/when-coding-agents-pass"
        className="border-edge text-accent mt-3 flex min-h-11 items-center justify-between gap-2 border-t pt-3 text-sm font-medium hover:underline"
      >
        Read the analysis <ArrowRight size={16} aria-hidden />
      </Link>
    </section>
  )
}
