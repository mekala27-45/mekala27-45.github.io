import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { formatPostDate, writingSummary, writingTitle } from '@/content'
import { getPublishedPosts } from '@/lib/posts'
import { SectionHeader } from '@/components/primitives/SectionHeader'
import { Reveal } from '@/components/primitives/Reveal'

export function WritingTeaser() {
  const all = getPublishedPosts()
  const posts = all.slice(0, 6)

  return (
    <section id="writing" aria-labelledby="writing-heading" className="section-pad below-fold">
      <div className="shell">
        <SectionHeader
          index="06"
          label="WRITING"
          heading={writingTitle}
          headingId="writing-heading"
          lede={writingSummary}
        />

        <ul className="grid gap-4 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal as="li" key={post.slug} delay={index * 80}>
              <Link
                href={`/writing/${post.slug}`}
                className="lit group/post flex h-full flex-col gap-4 rounded-[var(--radius-card)] p-6 sm:p-8"
              >
                <p className="mono text-ink-3 flex flex-wrap gap-3 text-xs tracking-[0.06em]">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden>·</span>
                  <span>{post.readingMinutes} min read</span>
                </p>
                <h3 className="font-display text-ink text-2xl leading-tight font-semibold tracking-tight">
                  {post.title}
                </h3>
                <p className="text-ink-2 max-w-[52ch] text-[0.9375rem] leading-relaxed">
                  {post.description}
                </p>
                <span className="mono text-accent mt-auto inline-flex items-center gap-2 pt-3 text-xs tracking-[0.08em] uppercase">
                  Read case study
                  <ArrowRight
                    aria-hidden
                    size={14}
                    className="transition-transform group-hover/post:translate-x-1"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Link
          href="/writing"
          className="mono text-accent mt-8 inline-flex h-11 items-center gap-2 text-[0.75rem] tracking-[0.08em] uppercase"
        >
          All articles ({all.length})
          <ArrowRight aria-hidden size={14} />
        </Link>
      </div>
    </section>
  )
}
