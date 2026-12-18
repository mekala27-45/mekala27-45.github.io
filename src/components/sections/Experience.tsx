import { education, employerLine } from '@/content'
import { SectionHeader } from '@/components/primitives/SectionHeader'
import { Reveal } from '@/components/primitives/Reveal'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-pad">
      <div className="shell">
        <SectionHeader
          index="04"
          label="BACKGROUND"
          heading="Work and education"
          headingId="experience-heading"
          lede={employerLine}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((entry) => (
            <Reveal key={entry.degree} className="lit rounded-[var(--radius-card)] p-6">
              <h3 className="text-ink text-lg leading-snug font-semibold">{entry.school}</h3>
              <p className="text-ink-2 mt-2 leading-relaxed">{entry.degree}</p>
              <p className="mono text-ink-3 mt-4 text-xs">{entry.location}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
