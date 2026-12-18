'use client'

import { useState } from 'react'
import { capabilities, capabilityGroups } from '@/content'
import type { CapabilityGroup } from '@/content/schema'
import { cn } from '@/lib/cn'

type Filter = 'All' | CapabilityGroup
const filters: readonly Filter[] = ['All', ...capabilityGroups]

export function CapabilityMatrix() {
  const [filter, setFilter] = useState<Filter>('All')
  const active = filter === 'All' ? capabilityGroups : [filter]
  const count = capabilities.filter((item) => active.includes(item.group)).length

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className={cn(
              'mono inline-flex min-h-11 max-w-full items-center rounded-full border px-4 text-xs transition-colors',
              filter === option
                ? 'border-accent text-ink bg-accent-soft'
                : 'border-edge-control text-ink-3 hover:text-ink hover:border-edge-strong',
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="mono text-ink-3 mt-5 text-xs">
        {count} skills {filter === 'All' ? `across ${active.length} groups` : `in ${filter}`}
      </p>
      <div className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {active.map((group) => (
          <div key={group} className="border-edge border-t py-4">
            <h3 className="text-ink font-semibold">{group}</h3>
            <p className="text-ink-2 mt-2 leading-relaxed">
              {capabilities
                .filter((item) => item.group === group)
                .map((item) => item.name)
                .join(' · ')}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
