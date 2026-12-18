'use client'

import { useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { evaluationExamples } from '@/content'
import { track } from '@/lib/analytics'
import { renderInlineCode } from '@/lib/inline-code'
import { cn } from '@/lib/cn'

type Choice = 'A' | 'B'

const RUBRIC_MAX = 5

function ScoreDots({ score, label }: { score: number; label: string }) {
  return (
    <span
      role="img"
      className="inline-flex items-center gap-1"
      aria-label={`${label}, ${score} out of 5`}
    >
      {Array.from({ length: RUBRIC_MAX }, (_, index) => (
        <span
          key={index}
          aria-hidden
          className={cn('size-[6px] rounded-[1px]', index < score ? 'bg-accent' : 'bg-edge')}
        />
      ))}
    </span>
  )
}

export function RatingWidget() {
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState<Choice | null>(null)
  const question = useRef<HTMLParagraphElement>(null)
  const example = evaluationExamples[index]

  if (!example) return null

  const answered = choice !== null

  const pick = (next: Choice) => {
    if (answered) return
    setChoice(next)
    track('eval_widget_interaction', { example: example.id, choice: next })
  }

  const goTo = (next: number) => {
    setIndex(
      ((next % evaluationExamples.length) + evaluationExamples.length) % evaluationExamples.length,
    )
    setChoice(null)
    requestAnimationFrame(() => question.current?.focus())
  }

  return (
    <div className="lit @container rounded-[var(--radius-card)]">
      <div className="border-edge flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-7">
        <p className="label">{example.source}</p>
        <div className="flex items-center gap-2" role="group" aria-label="Choose an example">
          {evaluationExamples.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(itemIndex)}
              aria-current={itemIndex === index ? 'true' : undefined}
              className={cn(
                'mono grid h-11 w-11 place-items-center rounded-lg border text-[0.75rem] transition-colors',
                itemIndex === index
                  ? 'border-accent text-ink bg-accent-soft'
                  : 'border-edge-control text-ink-3 hover:text-ink',
              )}
            >
              <span aria-hidden>{String(itemIndex + 1).padStart(2, '0')}</span>
              <span className="sr-only">
                Example {itemIndex + 1} of {evaluationExamples.length}. {item.brief}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 py-6 sm:px-7">
        <p
          ref={question}
          tabIndex={-1}
          className="text-ink max-w-[65ch] scroll-mt-28 text-lg leading-relaxed font-medium"
        >
          {renderInlineCode(example.prompt)}
        </p>

        <p className="label mt-6 mb-3">{answered ? 'MY REVIEW' : 'WHICH RESPONSE IS STRONGER?'}</p>

        <div className="grid gap-4 @[46rem]:grid-cols-2">
          {example.responses.map((response) => {
            const isChosen = choice === response.key
            const isWinner = example.winner === response.key
            return (
              <button
                key={response.key}
                type="button"
                onClick={() => pick(response.key)}
                aria-pressed={isChosen}
                aria-disabled={answered}
                className={cn(
                  'border-edge-control bg-canvas flex flex-col gap-3 rounded-xl border p-4 text-left transition-colors aria-disabled:cursor-default',
                  !answered && 'hover:border-accent/60',
                  answered && isWinner && 'border-accent bg-accent-soft',
                )}
              >
                <span className="flex w-full flex-wrap items-center justify-between gap-3">
                  <span className="mono text-ink text-[0.75rem] tracking-[0.14em]">
                    {response.model}
                  </span>
                  {answered ? (
                    <span
                      className={cn(
                        'mono flex items-center gap-1.5 text-[0.6875rem] tracking-[0.08em] uppercase',
                        isWinner ? 'text-accent' : 'text-ink-3',
                      )}
                    >
                      {isWinner ? <Check aria-hidden size={13} /> : null}
                      {isWinner ? 'Stronger' : 'Weaker'}
                    </span>
                  ) : null}
                </span>
                {response.text.map((paragraph) => (
                  <span
                    key={paragraph.slice(0, 20)}
                    className="text-ink-2 block text-[0.875rem] leading-relaxed"
                  >
                    {renderInlineCode(paragraph)}
                  </span>
                ))}
              </button>
            )
          })}
        </div>

        <div role="status" aria-live="polite">
          {answered ? (
            <div className="bg-sunken border-edge mt-6 rounded-xl border p-5">
              <p className="mono text-accent mb-3 text-[0.6875rem] tracking-[0.14em] uppercase">
                You chose {choice}. I would choose {example.winner}.
              </p>
              <p className="text-ink mb-3 text-[0.9375rem] font-medium">
                {example.annotation.verdict}
              </p>
              <p className="text-ink-2 mb-3 text-[0.9375rem] leading-relaxed">
                {example.annotation.why}
              </p>
              <p className="label mb-2">FAILURE MODE IN THE WEAKER ANSWER</p>
              <p className="text-ink-2 text-[0.9375rem] leading-relaxed">
                {example.annotation.failureMode}
              </p>
            </div>
          ) : null}
        </div>

        {answered ? (
          <details className="border-edge mt-4 border-b pb-3">
            <summary className="text-ink-2 cursor-pointer py-3 text-sm">
              How I scored each response on a five-point scale
            </summary>
            <ul className="grid gap-3 py-3 @[40rem]:grid-cols-2">
              {example.rubric.map((row) => (
                <li
                  key={row.dimension}
                  className="flex flex-wrap items-center justify-between gap-3"
                >
                  <span className="mono text-ink-2 text-xs">{row.dimension}</span>
                  <span className="mono text-ink-2 flex items-center gap-3 text-xs">
                    A <ScoreDots score={row.a} label={`Response A ${row.dimension}`} />
                    B <ScoreDots score={row.b} label={`Response B ${row.dimension}`} />
                  </span>
                </li>
              ))}
            </ul>
          </details>
        ) : null}

        {answered ? (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              className="mono border-edge-control text-ink hover:border-accent hover:text-accent inline-flex h-11 items-center rounded-full border px-5 text-[0.75rem] tracking-[0.08em] uppercase transition-colors"
            >
              Next example
            </button>
            <button
              type="button"
              onClick={() => goTo(index)}
              className="mono text-ink-3 hover:text-ink inline-flex h-11 items-center px-2 text-[0.75rem] tracking-[0.08em] uppercase transition-colors"
            >
              Try again
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
