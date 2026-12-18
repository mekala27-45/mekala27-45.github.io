import { ArrowUpRight } from 'lucide-react'
import { hero, heroMetrics, identity } from '@/content'
import { projects } from '@/content/projects'
import { MetricStrip } from '@/components/primitives/MetricStrip'
import { FieldBackdrop } from './FieldBackdrop'
import { HeroActions } from './HeroActions'
import { StatusChip } from './StatusChip'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-name"
      className="relative overflow-hidden pt-28 pb-12 lg:pt-36 lg:pb-16"
    >
      <FieldBackdrop opacity={0.24} pointer />
      <div className="shell relative grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex min-w-0 flex-col gap-6">
          <StatusChip />
          <h1
            id="hero-name"
            className="font-display text-ink text-[clamp(2.75rem,6.4vw,5.7rem)] leading-[1.04] font-semibold tracking-[-0.065em]"
          >
            {identity.name}
          </h1>
          <p className="mono text-accent flex flex-wrap items-center gap-x-2 gap-y-1 text-xs tracking-[0.06em] uppercase sm:text-sm">
            <span>{hero.roleLine}</span>
            <span className="text-ink-2">{hero.roleDetail}</span>
          </p>
          <p className="text-ink-2 max-w-[52ch] text-[1.0625rem] leading-[1.58] sm:text-[1.125rem]">
            {hero.paragraph}
          </p>
          <HeroActions />
        </div>
        <div className="lit min-w-0 rounded-[var(--radius-card)] px-5 py-3 sm:px-7">
          <h2 className="label pt-3 pb-4">Interactive projects</h2>
          <ul className="border-edge divide-edge divide-y border-t">
            {projects.map((item, index) => (
              <li key={item.slug}>
                <a href={item.demo} className="group flex min-h-16 items-center gap-4 py-4">
                  <span aria-hidden className="grid shrink-0 grid-cols-3 gap-1">
                    {Array.from({ length: 9 }, (_, n) => (
                      <span
                        key={n}
                        className={
                          ([341, 455, 186, 238][index] ?? 0) & (1 << n)
                            ? 'bg-accent size-1.5 rounded-[1px] group-hover:bg-warm'
                            : 'bg-edge size-1.5 rounded-[1px]'
                        }
                      />
                    ))}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="text-ink group-hover:text-accent block font-semibold">
                      {item.name}
                    </span>
                    <span className="text-ink-2 mt-0.5 block text-sm">{item.field}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    size={18}
                    className="text-accent shrink-0 transition-transform group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="shell relative mt-10 lg:mt-14">
        <MetricStrip metrics={heroMetrics} startOnMount />
      </div>
    </section>
  )
}
