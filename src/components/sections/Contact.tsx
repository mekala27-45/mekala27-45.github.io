import { ExternalLink } from 'lucide-react'
import { contact, identity } from '@/content'
import { SectionHeader } from '@/components/primitives/SectionHeader'
import { Reveal } from '@/components/primitives/Reveal'
import { FieldBackdrop } from '@/components/hero/FieldBackdrop'
import { EmailTarget } from '@/components/contact/EmailTarget'

const links = [
  { label: 'LINKEDIN', value: identity.linkedin, href: identity.linkedinUrl },
  { label: 'GITHUB', value: identity.github, href: identity.githubUrl },
]

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-sunken border-edge section-pad relative overflow-hidden border-t"
    >
      <FieldBackdrop opacity={0.15} pointer={false} />

      <div className="shell relative">
        <SectionHeader
          index="07"
          label="CONTACT"
          heading={contact.headline}
          headingId="contact-heading"
          lede={contact.want}
        />

        <div className="grid gap-4 md:grid-cols-3">
          <Reveal>
            <EmailTarget />
          </Reveal>
          {links.map((link, index) => (
            <Reveal key={link.label} delay={(index + 1) * 70}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="lit spotlight flex min-h-[3.5rem] items-center gap-4 rounded-[var(--radius-card)] p-4 sm:p-5"
              >
                <ExternalLink aria-hidden size={18} className="text-accent shrink-0" />
                <span className="min-w-0">
                  <span className="label block">{link.label}</span>
                  <span className="mono text-ink block truncate text-[0.8125rem]">
                    {link.value}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
