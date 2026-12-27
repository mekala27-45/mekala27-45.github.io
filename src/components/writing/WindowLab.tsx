'use client'

import { useState } from 'react'

// Fixed absolute calibration errors and signed test errors in minutes.
const calibration = [1, 3, 7, 2, 5, 6, 1, 4, 9, 2, 8, 4, 3, 15, 2, 1, 5, 3, 6].sort((a, b) => a - b)
const heldOut = [-8, 3, 1, 6, -4, 10, 2, -2, 7, 4, 0, -5, 5, 3, 2, 8, -1, 1, 6, 12]

export function WindowLab() {
  const [target, setTarget] = useState(90)
  const [delay, setDelay] = useState(0)
  const [selected, setSelected] = useState(5)
  const rank = Math.ceil(((calibration.length + 1) * target) / 100)
  const radius = calibration[rank - 1]!
  const errors = heldOut.map((error) => error + delay)
  const hits = errors.filter((error) => Math.abs(error) <= radius).length
  const error = errors[selected]!
  const over = Math.abs(error) - radius
  return (
    <section
      aria-label="Delivery window simulator"
      className="bg-sunken border-edge my-8 rounded-2xl border p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <strong className="font-display text-ink text-xl">Dispatch replay</strong>
        <button
          type="button"
          className="text-accent min-h-11 underline"
          onClick={() => {
            setDelay(0)
            setTarget(90)
            setSelected(5)
          }}
        >
          Reset replay
        </button>
      </div>
      <div className="my-5 grid gap-5 sm:grid-cols-2">
        <label className="text-ink flex flex-col gap-2">
          Target coverage
          <select
            className="bg-sunken border-edge-control min-h-11 rounded border px-3"
            value={target}
            onChange={(event) => setTarget(Number(event.target.value))}
          >
            {[80, 85, 90, 95].map((value) => (
              <option key={value} value={value}>
                {value}%
              </option>
            ))}
          </select>
        </label>
        <label className="text-ink flex flex-col gap-2">
          Added delay · {delay} min
          <input
            className="accent-accent min-h-11 w-full"
            type="range"
            min="0"
            max="10"
            value={delay}
            aria-label="Added delay"
            aria-valuetext={delay + ' minutes'}
            onChange={(event) => setDelay(Number(event.target.value))}
          />
        </label>
      </div>
      <div role="status" className="border-edge border-y py-4">
        <strong className="text-accent block text-3xl tabular-nums">
          {hits} of {errors.length} inside
        </strong>
        <span className="text-ink-2">
          {hits * 5}% observed · ±{radius} min · calibration rank {rank} of 19
        </span>
      </div>
      <div className="mt-5 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
        {errors.map((value, i) => {
          const inside = Math.abs(value) <= radius
          return (
            <button
              key={i}
              type="button"
              aria-label={
                'Delivery ' +
                (i + 1) +
                ', ' +
                value +
                ' minutes, ' +
                (inside ? 'inside' : 'outside')
              }
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className={
                'mono flex min-h-14 flex-col items-center justify-center rounded border text-sm ' +
                (inside ? 'bg-accent-soft text-ink border-edge' : 'border-edge-control text-warm') +
                (i === selected ? ' ring-accent ring-2 ring-offset-1' : '')
              }
            >
              <span aria-hidden>{inside ? '✓' : '×'}</span>
              {value > 0 ? '+' : ''}
              {value}
            </button>
          )
        })}
      </div>
      <div className="text-ink-2 mt-3 text-sm">
        Select a delivery. Each tile shows minutes from the forecast. A cross marks a miss.
      </div>
      <div className="text-ink mt-4 font-medium" aria-live="polite">
        Delivery {selected + 1} arrived{' '}
        {error === 0 ? 'on time' : Math.abs(error) + ' min ' + (error > 0 ? 'late' : 'early')}.{' '}
        {over > 0 ? over + ' min beyond the window.' : 'Inside the window.'}
      </div>
    </section>
  )
}
