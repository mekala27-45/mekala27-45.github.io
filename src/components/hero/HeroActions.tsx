'use client'

import Link from 'next/link'

import * as m from 'motion/react-m'
import { hero } from '@/content'
import { useMagnetic } from '@/hooks/useMagnetic'
import { buttonClasses } from '@/components/primitives/Button'
import { scrollToTarget } from '@/lib/scroll'

export function HeroActions() {
  const primary = useMagnetic()

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <m.a
        ref={primary.ref}
        href={hero.primaryCta.href}
        onPointerMove={primary.onPointerMove}
        onPointerLeave={primary.onPointerLeave}
        onClick={(event) => {
          event.preventDefault()
          scrollToTarget(hero.primaryCta.href)
        }}
        style={{ x: primary.x, y: primary.y }}
        className={buttonClasses('primary', 'lg')}
      >
        {hero.primaryCta.label}
      </m.a>
      <Link href="/contributions" className={buttonClasses('ghost', 'lg')}>
        Open source
      </Link>
    </div>
  )
}
