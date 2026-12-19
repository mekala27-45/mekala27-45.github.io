import { ExperimentIndex } from '@/components/systems/ExperimentIndex'
import { ProjectPreview } from '@/components/systems/ProjectPreview'
import { caseStudies, toCardData } from '@/content'
import { projects } from '@/content/projects'
import { SectionHeader } from '@/components/primitives/SectionHeader'
import { Reveal } from '@/components/primitives/Reveal'
import { PlatformSequence } from '@/components/systems/PlatformSequence'
import { CaseStudyCard } from '@/components/systems/CaseStudyCard'

export function Systems() {
  return (
    <section id="systems" aria-labelledby="systems-heading" className="section-pad">
      <div className="shell">
        <SectionHeader
          index="02"
          label="PROJECTS"
          heading="Selected work"
          headingId="systems-heading"
          lede="Open a demo, inspect the code or check the test behind each result. Select a screenshot for a closer look."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((item) => (
            <article
              key={item.slug}
              id={item.slug}
              className="lit flex min-w-0 flex-col gap-4 rounded-[var(--radius-card)] p-6 sm:p-8"
            >
              <ProjectPreview name={item.name} slug={item.slug} />
              <p className="label mt-2">{item.field}</p>
              <h3 className="text-headline font-display font-semibold">{item.name}</h3>
              <p className="text-accent font-medium">{item.outcome}</p>
              <p className="text-ink-2 leading-relaxed">{item.description}</p>
              <p className="mono text-ink-3 mt-auto text-xs">{item.stack}</p>
              <div className="border-edge flex flex-wrap gap-x-5 border-t pt-2 text-sm font-medium">
                <a
                  href={item.demo}
                  className="text-accent inline-flex min-h-11 items-center hover:underline"
                >
                  {item.action} ↗
                </a>
                <a
                  href={`https://github.com/mekala27-45/${item.slug}`}
                  className="text-ink inline-flex min-h-11 items-center hover:underline"
                  aria-label={`${item.name} code`}
                >
                  Code
                </a>
                <a
                  href={`https://github.com/mekala27-45/${item.slug}/blob/main/${item.evidence}`}
                  className="text-ink inline-flex min-h-11 items-center hover:underline"
                  aria-label={`${item.name} results`}
                >
                  Results
                </a>
              </div>
            </article>
          ))}
        </div>

        <ExperimentIndex />

        <h3 className="text-headline font-display mt-16 mb-7 font-semibold">Case studies</h3>
        <div className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} as="div" delay={(index % 2) * 80} className="h-full">
              <CaseStudyCard study={toCardData(study)} />
            </Reveal>
          ))}
        </div>
        <details className="border-edge mt-12 border-y">
          <summary className="text-ink hover:text-accent cursor-pointer py-6 text-lg font-semibold">
            How a price recommendation reaches an API
          </summary>
          <p className="text-ink-2 mb-6 max-w-[68ch] leading-relaxed">
            A simplified design for a pricing service. Select a stage to see how I would check the
            inputs, release a model and trace a prediction.
          </p>
          <PlatformSequence />
        </details>
      </div>
    </section>
  )
}
