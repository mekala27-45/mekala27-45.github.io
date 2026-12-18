import { SectionHeader } from '@/components/primitives/SectionHeader'
import { Reveal } from '@/components/primitives/Reveal'
import dynamic from 'next/dynamic'

const CapabilityMatrix = dynamic(() =>
  import('@/components/capabilities/CapabilityMatrix').then((mod) => mod.CapabilityMatrix),
)

export function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="section-pad below-fold"
    >
      <div className="shell">
        <SectionHeader
          index="05"
          label="SKILLS"
          heading="Tools and methods"
          headingId="capabilities-heading"
        />
        <Reveal>
          <CapabilityMatrix />
        </Reveal>
      </div>
    </section>
  )
}
