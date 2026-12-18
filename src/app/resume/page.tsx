import type { Metadata } from 'next'
import Link from 'next/link'
import {
  education,
  identity,
  resumeContributions,
  resumeProjects,
  resumeSkills,
  resumeSummary,
  roles,
} from '@/content'
import { buttonClasses } from '@/components/primitives/Button'

export const metadata: Metadata = {
  title: `Resume | ${identity.name}`,
  description: resumeSummary,
  alternates: { canonical: '/resume' },
  openGraph: { title: `Resume | ${identity.name}`, description: resumeSummary, url: '/resume' },
}

const linkStyle = 'text-ink underline decoration-current underline-offset-4 hover:text-accent'
const textStyle = 'text-ink-2 text-[0.9375rem] leading-relaxed'
const sectionStyle = 'mt-10 border-edge border-t pt-5 print:pt-2'
const publicWork = [
  { id: 'projects', label: 'Selected projects', items: resumeProjects },
  { id: 'open-source', label: 'Merged open source contributions', items: resumeContributions },
]

export default function ResumePage() {
  return (
    <div className="resume-doc pt-28 pb-24">
      <div className="shell max-w-[52rem]">
        <div className="no-print mb-10 flex flex-wrap items-center gap-3">
          <Link href="/" className={buttonClasses('quiet', 'md')}>
            Portfolio
          </Link>
          <a
            href={identity.resumePath}
            download={identity.resumeFileName}
            className={buttonClasses('primary', 'md')}
          >
            Download PDF
          </a>
        </div>

        <header>
          <h1 className="font-display text-[clamp(2rem,5vw,2.75rem)] leading-none font-semibold tracking-[-0.03em]">
            {identity.name}
          </h1>
          <p className="text-ink-2 mt-3 text-[1.0625rem]">
            Software Engineer · Data, Analytics and Machine Learning
          </p>
          <p className="text-ink-2 mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <span>{identity.location}</span>
            <a href={`mailto:${identity.email}`} className={linkStyle}>
              {identity.email}
            </a>
            <a href={identity.linkedinUrl} className={linkStyle}>
              LinkedIn
            </a>
            <a href={identity.githubUrl} className={linkStyle}>
              GitHub
            </a>
          </p>
        </header>

        <p className={`mt-5 ${textStyle}`}>{resumeSummary}</p>

        <section aria-labelledby="resume-experience" className={sectionStyle}>
          <h2 id="resume-experience" className="label mb-4">
            Professional experience
          </h2>
          <div className="flex flex-col gap-8">
            {roles.map((role) => (
              <article key={role.id} className="resume-role">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-ink text-[1.0625rem] font-semibold">
                    {role.company} · {role.title}
                  </h3>
                  <p className="text-ink-2 text-sm">
                    {role.location} · {role.dates}
                  </p>
                </div>
                <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className={textStyle}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="resume-skills" className={sectionStyle}>
          <h2 id="resume-skills" className="label mb-4">
            Technical skills
          </h2>
          <dl className="flex flex-col gap-3">
            {resumeSkills.map(({ area, tools }) => (
              <div key={area} className="grid gap-x-3 sm:grid-cols-[10rem_1fr]">
                <dt className="text-ink text-[0.9375rem] font-semibold">{area}</dt>
                <dd className={textStyle}>{tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        {publicWork.map(({ id, label, items }) => (
          <section key={id} aria-labelledby={`resume-${id}`} className={sectionStyle}>
            <h2 id={`resume-${id}`} className="label mb-4">
              {label}
            </h2>
            <ul className="flex flex-col gap-3">
              {items.map(({ name, url, description }) => (
                <li key={url} className={`break-inside-avoid ${textStyle}`}>
                  <a className={`mr-2 font-semibold ${linkStyle}`} href={url}>
                    {name}
                  </a>{' '}
                  {description}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="resume-education" className={sectionStyle}>
          <h2 id="resume-education" className="label mb-4">
            Education
          </h2>
          <ul className="flex flex-col gap-3">
            {education.map(({ school, degree }) => (
              <li key={degree} className={textStyle}>
                <strong className="text-ink mr-2 font-semibold">{school}</strong> {degree}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
