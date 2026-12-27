import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { compileMDX } from 'next-mdx-remote/rsc'
import rehypeSlug from 'rehype-slug'
import rehypeShiki from '@shikijs/rehype'
import remarkGfm from 'remark-gfm'
import { formatPostDate, identity } from '@/content'
import { getPublishedPosts, getPost } from '@/lib/posts'
import { ReadingProgress } from '@/components/writing/ReadingProgress'
import { TableOfContents } from '@/components/writing/TableOfContents'
import { ReceiptReview } from '@/components/writing/ReceiptReview'
import { FrameFind, MissingTips, Handshake, ReceiptPilot } from '@/components/writing/CaseExamples'
import { WindowLab } from '@/components/writing/WindowLab'
import { CodeBlock } from '@/components/writing/CodeBlock'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post || post.draft) return {}

  return {
    title: `${post.title} | ${identity.name}`,
    description: post.description,
    alternates: { canonical: `/writing/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: [identity.name],
      url: `/writing/${post.slug}`,
    },
    twitter: { card: 'summary', title: post.title, description: post.description },
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post || post.draft) notFound()
  const posts = getPublishedPosts()
  const another =
    posts.length > 1
      ? posts[(posts.findIndex((item) => item.slug === slug) + 1) % posts.length]
      : undefined

  const { content } = await compileMDX({
    source: post.body,
    components: {
      pre: CodeBlock,
      MissingTips,
      Handshake,
      ReceiptPilot,
      ReceiptReview,
      FrameFind,
      WindowLab,
    },
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeShiki,
            {
              themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
              defaultColor: false,
            },
          ],
        ],
      },
    },
  })

  return (
    <article className="pt-28 pb-24">
      <ReadingProgress />

      <div className="shell max-w-[72rem]">
        <Link
          href="/writing"
          className="mono text-ink-3 hover:text-accent mb-8 inline-flex h-11 items-center gap-2 text-[0.75rem] tracking-[0.08em] uppercase transition-colors"
        >
          <ArrowLeft aria-hidden size={14} />
          All notes
        </Link>

        <header className="border-edge border-b pb-8">
          <h1 className="font-display max-w-[24ch] text-[clamp(1.875rem,4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
            {post.title}
          </h1>
          <p className="mono text-ink-3 mt-5 flex flex-wrap gap-3 text-[0.75rem] tracking-[0.08em]">
            <span>{identity.name}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden>·</span>
            <span>{post.readingMinutes} min read</span>
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="post-body min-w-0 lg:col-span-8">{content}</div>
          <aside className="hidden lg:col-span-4 lg:block">
            <TableOfContents headings={post.headings} />
          </aside>
        </div>
        {another ? (
          <Link
            href={`/writing/${another.slug}`}
            className="border-edge mt-14 flex items-center justify-between gap-4 border-t pt-8"
          >
            <span>
              <span className="label mb-2 block">More writing</span>
              <span className="font-display text-ink text-xl font-semibold">{another.title}</span>
            </span>
            <ArrowRight aria-hidden className="text-accent shrink-0" size={20} />
          </Link>
        ) : null}
      </div>
    </article>
  )
}
