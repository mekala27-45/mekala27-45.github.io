import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { formatPostDate, identity, writingSummary, writingTitle } from '@/content'
import { getPublishedPosts } from '@/lib/posts'
import { Reveal } from '@/components/primitives/Reveal'

export const metadata: Metadata = {
  title: `${writingTitle} | ${identity.name}`,
  description: writingSummary,
  alternates: { canonical: '/writing' },
  openGraph: { title: writingTitle, description: writingSummary, url: '/writing', type: 'website' },
}

export default function WritingIndexPage() {
  const posts = getPublishedPosts()

  return (
    <div className="pt-28 pb-24">
      <div className="shell max-w-[56rem]">
        <Link
          href="/#writing"
          className="mono text-accent mb-8 inline-flex h-11 items-center gap-2 text-xs tracking-[0.08em] uppercase"
        >
          <ArrowLeft aria-hidden size={14} />
          Back to portfolio
        </Link>
        <h1 className="text-section font-display font-semibold">{writingTitle}</h1>
        <p className="text-lede text-ink-2 mt-5 max-w-[60ch]">{writingSummary}</p>

        <ul className="divide-edge border-edge mt-12 flex flex-col divide-y border-y">
          {posts.map((post) => (
            <Reveal as="li" key={post.slug}>
              <Link href={`/writing/${post.slug}`} className="group/post block py-7">
                <p className="mono text-ink-3 mb-3 flex flex-wrap gap-3 text-xs tracking-[0.06em]">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden>·</span>
                  <span>{post.readingMinutes} min read</span>
                </p>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-ink group-hover/post:text-accent text-2xl leading-tight font-semibold tracking-tight transition-colors">
                    {post.title}
                  </h2>
                  <ArrowRight aria-hidden size={18} className="text-accent shrink-0" />
                </div>
                <p className="text-ink-2 mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed">
                  {post.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  )
}
