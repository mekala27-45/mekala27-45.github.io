import Link from 'next/link'
import { contributions, mergedCount } from '@/content'
import { ArrowUpRight } from 'lucide-react'

export function TrustBar() {
  return (
    <section
      id="open-source"
      aria-labelledby="oss-title"
      className="bg-sunken border-edge border-y"
    >
      <div className="shell py-12">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="oss-title" className="text-headline font-display font-semibold">
            Open source contributions
          </h2>
          <Link
            href="/contributions"
            className="mono text-accent inline-flex min-h-11 items-center gap-1 text-sm hover:underline"
          >
            Explore all {mergedCount} merged pull requests <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
        <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {contributions.map(({ project, pr, fix }) => (
            <li key={pr}>
              <a
                href={`https://github.com/${pr}`}
                className="group border-edge hover:border-accent flex h-full flex-col gap-2 border-t py-4"
              >
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-ink group-hover:text-accent">{project}</strong>
                  <span className="mono text-accent text-xs">#{pr.split('/').pop()} ↗</span>
                </span>
                <span className="text-ink-2 text-[0.9375rem] leading-relaxed">{fix}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
