import { RunExplorer } from './RunExplorer'
import { hero, heroMetrics, identity } from '@/content'
import { MetricStrip } from '@/components/primitives/MetricStrip'
import { HeroActions } from './HeroActions'
import { StatusChip } from './StatusChip'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-name"
      className="masthead relative overflow-hidden pt-24 pb-12 lg:pt-28 lg:pb-16"
    >
      <div className="shell relative grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <StatusChip />
          <h1
            id="hero-name"
            className="font-display text-ink text-[clamp(2.75rem,6.4vw,5.7rem)] leading-[1.04] font-semibold tracking-[-0.065em]"
          >
            {identity.name}
          </h1>
          <p className="mono text-accent flex flex-wrap items-center gap-x-2 gap-y-1 text-xs tracking-[0.06em] uppercase sm:text-sm">
            <span>{hero.roleLine}</span>
            <span className="text-ink-2 basis-full sm:basis-auto">
              <span className="hidden sm:inline" aria-hidden>
                ·{' '}
              </span>
              {hero.roleDetail}
            </span>
          </p>
          <p className="text-ink-2 max-w-[52ch] text-[1.0625rem] leading-[1.58] sm:text-[1.125rem]">
            {hero.paragraph}
          </p>
          <div className="text-ink-2 flex flex-col gap-2 text-sm leading-relaxed">
            <a
              className="text-accent flex min-h-11 w-fit items-center font-semibold underline underline-offset-4"
              href="https://github.com/mekala27-45/xdp-watch#compare-two-table-sizes"
            >
              XDP Watch · Compare the four packet decisions
            </a>
            <p>
              More verification work:{' '}
              <a
                className="underline underline-offset-4"
                href="https://mekala27-45.github.io/tracepath/"
              >
                Tracepath receipt checks
              </a>{' '}
              and{' '}
              <a
                className="underline underline-offset-4"
                href="https://mekala27-45.github.io/trajectory/reliability/"
              >
                Trajectory regression tests
              </a>
              .
            </p>
            <p>Studying NVIDIA BlueField DPU architecture, SmartNIC offload and SR-IOV.</p>
          </div>
          <HeroActions />
        </div>
        <div className="grid min-w-0 gap-6">
          <div className="replay">
            <p className="label">XDP Watch · Offline replay</p>
            <h2>Same count, different packets</h2>
            <table>
              <caption>Packet decisions by arrival time in milliseconds</caption>
              <thead>
                <tr>
                  <th scope="col">Time (ms)</th>
                  <th scope="col">0</th>
                  <th scope="col">800</th>
                  <th scope="col">900</th>
                  <th scope="col">1000</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">1 slot</th>
                  <td>Pass</td>
                  <td>Drop</td>
                  <td>Drop</td>
                  <td>Pass</td>
                </tr>
                <tr>
                  <th scope="row">2 slots</th>
                  <td>Pass</td>
                  <td>Pass</td>
                  <td>Drop</td>
                  <td>Drop</td>
                </tr>
              </tbody>
            </table>
            <details>
              <summary>Why did the last packet drop?</summary>
              <p>
                The larger table let flow B through at 800 ms. At one token per second, it had only
                0.2 tokens at 1,000 ms. The smaller table had just freed a slot, so B started with a
                full token.
              </p>
            </details>
          </div>
          <RunExplorer />
        </div>
      </div>
      <div className="shell relative mt-10 lg:mt-14">
        <MetricStrip metrics={heroMetrics} startOnMount />
      </div>
    </section>
  )
}
