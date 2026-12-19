'use client'

import { useState, type ReactNode } from 'react'

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section
      aria-label={title}
      className="border-edge bg-sunken text-ink-2 space-y-4 rounded-2xl border p-4 text-base leading-relaxed sm:p-6"
    >
      <p className="text-ink font-semibold">{title}</p>
      {children}
    </section>
  )
}

function Comparison({
  options,
  second,
  choose,
}: {
  options: [string, string]
  second: boolean
  choose: (next: boolean) => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option, i) => (
        <button
          type="button"
          key={option}
          aria-pressed={second === (i === 1)}
          onClick={() => choose(i === 1)}
          className="border-edge-control bg-canvas text-ink hover:border-accent aria-pressed:bg-ink aria-pressed:text-canvas min-h-11 rounded-lg border px-3 py-2 text-sm font-medium"
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export function MissingTips() {
  const [missing, setMissing] = useState(90)
  return (
    <Example title="Would the alert fire?">
      <label className="block">
        <span className="flex flex-wrap justify-between gap-x-4">
          Trips missing a tip <strong>{missing}%</strong>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={missing}
          aria-label="Trips missing a tip"
          aria-valuetext={missing + '%'}
          onChange={(event) => setMissing(Number(event.currentTarget.value))}
          className="block h-11 w-full cursor-pointer accent-[var(--accent)]"
        />
      </label>
      <div className="space-y-4" aria-live="polite" aria-atomic="true">
        {[
          { label: 'Original', max: missing / 2, mean: missing / 4 },
          { label: 'Corrected', max: missing, mean: missing / 5 },
        ].map((row) => (
          <div key={row.label}>
            <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-sm">
              <strong>{row.label}</strong>
              <span className="tabular-nums">
                Max {row.max}% · Mean {row.mean}% · {row.max > 50 ? 'Alert' : 'Quiet'}
              </span>
            </div>
            <div aria-hidden className="bg-edge relative mt-2 h-2 rounded-full">
              <div className="bg-accent h-full rounded-full" style={{ width: row.max + '%' }} />
              <span className="bg-ink absolute top-1/2 left-1/2 h-4 w-px -translate-y-1/2" />
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm">
        The bars show the maximum. The alert fires above 50%. The other four inputs are complete.
      </p>
    </Example>
  )
}

export function Handshake() {
  const [retry, setRetry] = useState(true)
  return (
    <Example title="Two callers after an outage">
      <p>
        In this simulation the first handshake fails. The server recovers before two more callers
        arrive.
      </p>
      <Comparison
        options={['Keep the failure', 'Share one retry']}
        second={retry}
        choose={setRetry}
      />
      <div aria-live="polite" aria-atomic="true" className="space-y-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {['Caller A', 'Caller B'].map((name, i) => (
            <div key={name} className="border-edge bg-canvas rounded-lg border p-3 text-sm">
              <strong className="block">{name}</strong>
              {retry
                ? i === 0
                  ? 'Starts handshake 2'
                  : 'Waits for handshake 2'
                : 'Reads the saved failure'}
            </div>
          ))}
        </div>
        <p>
          {retry
            ? '2 handshakes in total. Both callers succeed.'
            : '1 handshake in total. Both callers fail without reaching the server.'}
        </p>
      </div>
    </Example>
  )
}

export function ReceiptPilot() {
  const [checked, setChecked] = useState(true)
  const correct = checked ? 15 : 19
  const wrong = checked ? 0 : 1
  const review = 32 - correct - wrong
  return (
    <Example title="Compare the same 32 receipts">
      <Comparison
        options={['Reading order only', 'Add checks']}
        second={checked}
        choose={setChecked}
      />
      <div aria-live="polite" aria-atomic="true">
        <div aria-hidden className="mb-3 grid grid-cols-8 gap-1.5 sm:grid-cols-16">
          {Array.from({ length: 32 }, (_, i) => (
            <span
              key={i}
              className={
                'grid aspect-square place-items-center rounded border text-sm font-bold ' +
                (i < correct
                  ? 'border-accent bg-accent/10 text-accent'
                  : i < correct + wrong
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-edge-control text-ink-2')
              }
            >
              {i < correct ? '✓' : i < correct + wrong ? '×' : '?'}
            </span>
          ))}
        </div>
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm tabular-nums">
          <span>✓ {correct} correct</span>
          <span>× {wrong} wrong</span>
          <span>? {review} for review</span>
        </p>
      </div>
      <p className="text-sm">
        Each square represents one receipt. These are the pilot counts grouped by outcome.
      </p>
    </Example>
  )
}

const attachmentRows = [
  { name: 'Relevant', both: 61, gained: 52, lost: 1, neither: 20 },
  { name: 'Stale', both: 4, gained: 0, lost: 1, neither: 19 },
  { name: 'Missing', both: 13, gained: 0, lost: 0, neither: 9 },
]

export function FrameFind() {
  const [filter, setFilter] = useState('All')
  const rows = attachmentRows.filter((row) => filter === 'All' || row.name === filter)
  const sum = (key: 'both' | 'gained' | 'lost' | 'neither') =>
    rows.reduce((total, row) => total + row[key], 0)
  const both = sum('both')
  const gained = sum('gained')
  const lost = sum('lost')
  const neither = sum('neither')
  const total = both + gained + lost + neither

  return (
    <Example title="When did the right ticket rank first?">
      <div role="group" aria-label="Screenshot type" className="flex flex-wrap gap-2">
        {['All', ...attachmentRows.map((row) => row.name)].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
            className="border-edge-control bg-canvas text-ink hover:border-accent aria-pressed:bg-ink aria-pressed:text-canvas min-h-11 rounded-lg border px-3 py-2 text-sm font-medium"
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="space-y-4 tabular-nums">
        <p className="text-ink text-sm font-medium">
          {total} reports · Text alone {both + lost} · Combined search {both + gained}
        </p>
        {[
          { label: 'Both ranked it first', count: both, color: 'bg-ink-3' },
          { label: 'Gained first place', count: gained, color: 'bg-accent' },
          { label: 'Lost first place', count: lost, color: 'bg-warm' },
          { label: 'Neither ranked it first', count: neither, color: 'bg-ink-3' },
        ].map(({ label, count, color }) => (
          <div key={label}>
            <div className="flex justify-between gap-3 text-sm">
              <span>{label}</span>
              <strong>{count}</strong>
            </div>
            <div className="bg-edge mt-1 h-2 rounded-full" aria-hidden>
              <div
                className={`h-full rounded-full ${color}`}
                style={{ width: (100 * count) / total + '%' }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm">
        Each report counts once. Bar lengths show the share of reports in the selected group.
      </p>
    </Example>
  )
}
