'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import changes from '@/content/merged.json'

const categories = ['All', ...new Set(changes.map((c) => c.category))]

export function ContributionList() {
  const [filter, setFilter] = useState('All')
  const visible = changes.filter((c) => filter === 'All' || c.category === filter)
  return (
    <>
      <div role="group" aria-label="Filter contributions" className="mt-10 flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={item === filter}
            className="border-edge-control hover:border-accent aria-pressed:bg-accent aria-pressed:text-canvas aria-pressed:border-accent min-h-11 rounded-full border px-4 text-sm font-medium transition-colors"
          >
            {item}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mono text-ink-3 mt-6 mb-3 text-xs uppercase">
        {visible.length} of {changes.length} pull requests
      </p>
      <ul className="divide-edge border-edge divide-y border-y">
        {visible.map((change) => (
          <li key={change.url}>
            <a
              className="group/row grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-2 py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_auto] md:gap-x-8"
              href={change.url}
            >
              <div className="min-w-0">
                <span className="font-display group-hover/row:text-accent block text-lg leading-tight font-semibold [overflow-wrap:anywhere]">
                  {change.repo} <span className="text-accent">#{change.number}</span>
                </span>
                <span className="mono text-ink-3 mt-2 block text-xs">
                  {change.category} ·{' '}
                  <time dateTime={change.mergedAt}>{change.mergedAt.slice(0, 10)}</time>
                </span>
              </div>
              <span className="text-ink-2 col-span-2 max-w-[64ch] leading-relaxed md:col-span-1">
                {change.summary}
              </span>
              <ArrowUpRight
                className="text-accent col-start-2 row-start-1 mt-0.5 md:col-start-3"
                aria-hidden
                size={19}
              />
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
