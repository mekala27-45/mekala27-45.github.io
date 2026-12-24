import { RunExplorer } from './RunExplorer'
import { hero, heroMetrics, identity } from '@/content'
import { MetricStrip } from '@/components/primitives/MetricStrip'
import { HeroActions } from './HeroActions'
import { StatusChip } from './StatusChip'
import { packets } from '@/content/packets'
import { PacketReplay } from './PacketReplay'

export function Hero() {
  return (
    <section aria-labelledby="hero-name">
      <div className="masthead">
        <div className="shell">
          <div className="intro">
            <StatusChip />
            <h1 id="hero-name">{identity.name}</h1>
            <p className="discipline">
              <strong>{hero.roleLine}</strong>
              <span>{hero.roleDetail}</span>
            </p>
            <p className="mission">{hero.paragraph}</p>
            <HeroActions />
          </div>
          <PacketReplay />
        </div>
        <div className="shell numbers">
          <MetricStrip metrics={heroMetrics} startOnMount />
        </div>
      </div>
      <div id="verification" className="shell evidence">
        <div>
          <p className="label">Verification · Two examples</p>
          <h2>What the totals hide</h2>
          <p>
            Both tables admitted two packets. Only one packet passed both. The same issue shows up
            in agent evaluation, where a passing run can still contain an invalid tool call.
          </p>
          <p>Studying NVIDIA BlueField DPU architecture, SmartNIC offload and SR-IOV.</p>
          <a href="#capabilities">View tools and methods ↓</a>
        </div>
        <div className="replay">
          <p className="label">XDP Watch · Offline replay</p>
          <h2>Same count, different packets</h2>
          <table>
            <caption>Packet decisions by arrival time in milliseconds</caption>
            <thead>
              <tr>
                <th scope="col">Time (ms)</th>
                {packets.map(({ time }) => (
                  <th scope="col" key={time}>
                    {time}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">1 slot</th>
                {packets.map(({ time, one }) => (
                  <td key={time}>{one}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">2 slots</th>
                {packets.map(({ time, two }) => (
                  <td key={time}>{two}</td>
                ))}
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
          <a href="https://github.com/mekala27-45/xdp-watch#compare-two-table-sizes">
            XDP Watch · Compare the four packet decisions
          </a>
          <a href="https://mekala27-45.github.io/tracepath/">Tracepath receipt checks</a>
          <a href="https://mekala27-45.github.io/trajectory/reliability/">
            Trajectory regression tests
          </a>
        </div>
        <RunExplorer />
      </div>
    </section>
  )
}
