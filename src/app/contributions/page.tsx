import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { mergedSearch } from '@/content'
import changes from '@/content/merged.json'
import { ContributionList } from './ContributionList'

export const metadata: Metadata = {
  title: 'Open source contributions | Ajay Mekala',
  description:
    'Explore merged fixes in data engineering, machine learning, developer tools and document processing. Each change links directly to the upstream code and review.',
  alternates: { canonical: '/contributions' },
}

export default function ContributionsPage() {
  const count = new Set(changes.map((c) => c.repo)).size
  return (
    <div className="shell pt-28 pb-24">
      <Link
        className="mono text-accent mb-8 inline-flex min-h-11 items-center gap-2 text-xs tracking-[0.08em] uppercase"
        href="/#open-source"
      >
        <ArrowLeft size={15} aria-hidden /> Back to portfolio
      </Link>
      <p className="label mb-4">Open source / December 2026</p>
      <h1 className="text-section font-display max-w-[18ch] font-semibold">
        {changes.length} merged changes across {count} projects
      </h1>
      <p className="text-ink-2 text-lede mt-5 max-w-[60ch]">
        A classifier changed its objective. A monitor hid missing data. These fixes started with
        results that looked plausible until I checked them against the inputs.
      </p>
      <ContributionList />
      <a
        className="text-accent mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline"
        href={mergedSearch}
      >
        Check the latest merges on GitHub <ArrowUpRight size={16} aria-hidden />
      </a>
    </div>
  )
}
