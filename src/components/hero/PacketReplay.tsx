'use client'

import { useState } from 'react'
import { packets } from '@/content/packets'

export function PacketReplay() {
  const [position, setPosition] = useState(1)
  const packet = packets[position] ?? packets[0]

  return (
    <figure className="signal" aria-label="XDP Watch packet replay">
      <figcaption>
        <strong>XDP Watch</strong>
        <span>Offline replay</span>
      </figcaption>
      <div className="circuit" aria-hidden="true">
        <span data-result={packet.one}>1 slot · {packet.one}</span>
        <span data-result={packet.two}>2 slots · {packet.two}</span>
      </div>
      <div className="times" role="group" aria-label="Select packet arrival time">
        {packets.map(({ time }, index) => (
          <button
            key={time}
            type="button"
            aria-pressed={index === position}
            onClick={() => setPosition(index)}
          >
            {time} ms
          </button>
        ))}
      </div>
      <p role="status" aria-atomic="true">
        <strong>Flow {packet.flow}</strong>
        <span className="sr-only">
          {packet.time} ms. One slot: {packet.one}. Two slots: {packet.two}.{' '}
        </span>
        {packet.reason}
      </p>
      <a href="#verification">Compare all four packets ↓</a>
    </figure>
  )
}
