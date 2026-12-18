'use client'

import { useState } from 'react'
import { platformStages } from '@/content'
import { PlatformDiagram } from './PlatformDiagram'

export function PlatformSequence() {
  const [stage, setStage] = useState(1)
  return (
    <div className="mb-8 grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
      <figure className="lit hidden rounded-xl sm:block lg:sticky lg:top-20">
        <PlatformDiagram stage={stage} />
      </figure>
      <ol className="divide-edge divide-y">
        {platformStages.map((item) => (
          <li key={item.index}>
            <details
              open={item.index === stage}
              onToggle={(event) => {
                if (event.currentTarget.open && item.index !== stage) setStage(item.index)
              }}
            >
              <summary className="mono hover:text-accent cursor-pointer py-4 text-xs">
                {String(item.index).padStart(2, '0')} / {item.title}
              </summary>
              <p className="text-ink-2 pb-5 text-[0.9375rem] leading-relaxed">{item.caption}</p>
            </details>
          </li>
        ))}
      </ol>
    </div>
  )
}
