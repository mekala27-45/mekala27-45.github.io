'use client'

import { useRef, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'

/** Replaces `pre` in the MDX mapping so every code block gets a copy control. */
export function CodeBlock({ children }: { children?: ReactNode }) {
  const node = useRef<HTMLPreElement>(null)
  const { copied, copy } = useCopyToClipboard()

  return (
    <div className="flex items-start gap-2">
      <pre
        ref={node}
        tabIndex={0}
        role="region"
        aria-label="Code example"
        className="border-edge min-w-0 flex-1 overflow-x-auto rounded-xl border bg-[var(--code-bg)] p-4"
      >
        {children}
      </pre>
      <button
        type="button"
        onClick={() => void copy(node.current?.innerText ?? '')}
        className="border-edge-control bg-canvas text-ink-3 hover:text-accent grid size-11 shrink-0 place-items-center rounded-lg border"
        aria-label={copied ? 'Code copied' : 'Copy code'}
      >
        {copied ? <Check aria-hidden size={14} /> : <Copy aria-hidden size={14} />}
      </button>
    </div>
  )
}
