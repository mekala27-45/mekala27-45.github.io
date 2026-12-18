import { evaluationMetrics } from '@/content'
import { SectionHeader } from '@/components/primitives/SectionHeader'
import { Reveal } from '@/components/primitives/Reveal'
import { MetricStrip } from '@/components/primitives/MetricStrip'
import dynamic from 'next/dynamic'

const RatingWidget = dynamic(() =>
  import('@/components/evaluation/RatingWidget').then((mod) => mod.RatingWidget),
)

export function EvaluationLab() {
  return (
    <section
      id="evaluation"
      aria-labelledby="evaluation-heading"
      className="bg-sunken border-edge section-pad below-fold border-y"
    >
      <div className="shell">
        <SectionHeader
          index="03"
          label="INTERACTIVE REVIEW"
          heading="Which approach would you trust?"
          headingId="evaluation-heading"
          lede="I wrote three short examples about booking conflicts, sales reports and search quality. Pick a response to see how I would test it and what could go wrong."
        />

        <Reveal>
          <RatingWidget />
        </Reveal>

        <Reveal className="mt-16">
          <h3 className="label mb-4">SEPARATE STUDY / TRAJECTORY</h3>
          <p className="text-ink-2 mb-6 max-w-[65ch] leading-relaxed">
            I tested five coding models on twelve tasks. In 29 of the 70 runs that passed, the agent
            still made at least one invalid tool call. I found those errors by checking the steps
            each agent took along the way.
          </p>
          <MetricStrip metrics={evaluationMetrics} />
          <div className="text-accent mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a
              href="https://github.com/mekala27-45/trajectory/blob/main/MODEL-RESULTS.md"
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              Read the study and its limitations
            </a>
            <a
              href="https://mekala27-45.github.io/trajectory/reliability/"
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              Compare runs and set thresholds
            </a>
            <a
              href="https://mekala27-45.github.io/trajectory/"
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              Explore the run history
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
