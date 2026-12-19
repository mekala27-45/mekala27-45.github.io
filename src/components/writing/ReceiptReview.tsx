'use client'

import { useState } from 'react'

type ReceiptBox = {
  text: string
  column: number
  row: number
  score: string
}

type Example = {
  name: string
  boxes: readonly ReceiptBox[]
  layout: string
  order: string
  choices: readonly { amount: string; feedback: string }[]
  reason: string
  change?: number | null
}

const changeOptions = [80000, 81000, null] as const

function paymentExample(change: number | null): Example {
  const boxes = [
    { text: '20.000', column: 2, row: 1, score: '0.98' },
    { text: 'TOTAL:', column: 1, row: 1, score: '0.98' },
    { text: '100.000', column: 2, row: 2, score: '0.98' },
    { text: 'CASH', column: 1, row: 2, score: '0.98' },
  ]
  if (change !== null) {
    boxes.push(
      { text: change.toLocaleString('id-ID'), column: 2, row: 3, score: '0.98' },
      { text: 'CHANGE', column: 1, row: 3, score: '0.98' },
    )
  }

  let reason = 'Review required. Without change, the payment cannot resolve the two readings.'
  if (change !== null) {
    const balance = 100000 - change
    const check = '100,000 minus ' + change.toLocaleString('en-US') + ' is '
    const amount = balance.toLocaleString('en-US') + ' IDR.'
    const decision =
      balance === 20000
        ? 'This confirms the printed total. Pagebound selects 20,000 IDR.'
        : 'This conflicts with the printed total. Pagebound flags it without replacing the total.'
    reason = check + amount + ' ' + decision
  }
  return {
    name: 'Payment check',
    change,
    boxes,
    layout: '20,000 IDR sits beside TOTAL. The 100,000 IDR below it is the cash tendered.',
    order: 'The reader put 20,000 before TOTAL and 100,000 immediately after it.',
    choices: [],
    reason,
  }
}

// Preserve the input order of the synthetic OCR boxes. Only their layout changes.
const examples = [
  {
    name: 'Reading order',
    boxes: [
      { text: '25.000', column: 2, row: 1, score: '0.99' },
      { text: 'TOTAL', column: 1, row: 1, score: '0.99' },
      { text: '30.000', column: 2, row: 2, score: '0.99' },
    ],
    layout: '25,000 IDR sits beside TOTAL. The 30,000 IDR box is one row lower.',
    order: 'The reader saw 25,000 IDR first, then TOTAL, then 30,000 IDR.',
    choices: [
      { amount: '25,000 IDR', feedback: '25,000 IDR matches the reference.' },
      {
        amount: '30,000 IDR',
        feedback: '30,000 IDR follows TOTAL in the text but belongs to another row.',
      },
    ],
    reason:
      'The two readings disagree. Both amounts scored 0.99, so the reviewer needs to see where each one appeared.',
  },
  {
    name: 'Repeated amount',
    boxes: [
      { text: 'TOTAL', column: 1, row: 1, score: '0.99' },
      { text: '200', column: 2, row: 1, score: '0.99' },
      { text: '200', column: 3, row: 1, score: '0.99' },
    ],
    layout: 'Two separate 200 IDR boxes sit to the right of TOTAL.',
    order: 'TOTAL comes first. The reader then lists 200 IDR twice.',
    choices: [
      { amount: '200 IDR', feedback: 'The digits match, but the source box is ambiguous.' },
    ],
    reason:
      'Two boxes share the row. Pagebound needs a single box it can point back to, even when both values are identical.',
  },
  {
    name: 'Low confidence',
    boxes: [
      { text: 'TOTAL', column: 1, row: 1, score: '0.99' },
      { text: '300', column: 2, row: 1, score: '0.89' },
    ],
    layout: '300 IDR sits beside TOTAL. Check the recognition score under each box.',
    order: '300 IDR immediately follows TOTAL. Its recognition score is lower than the label’s.',
    choices: [
      {
        amount: '300 IDR',
        feedback: 'The layout supports 300 IDR, but the test has no reference total.',
      },
    ],
    reason:
      '0.89 falls below the 0.90 threshold. The label and the amount must both meet that cutoff before the reader can use the row.',
  },
  paymentExample(80000),
] as const satisfies readonly Example[]

const control =
  'border-edge-control bg-canvas text-ink hover:border-accent aria-pressed:bg-ink aria-pressed:text-canvas min-h-11 rounded-lg border px-3 py-2 text-sm font-medium'

function Receipt({ example, linear }: { example: Example; linear: boolean }) {
  const columns = Math.max(...example.boxes.map((box) => box.column))
  const gridTemplateColumns = linear
    ? 'repeat(auto-fit, minmax(min(100%, 5rem), 1fr))'
    : 'repeat(' + columns + ', minmax(0, 1fr))'
  return (
    <figure className="border-edge bg-canvas rounded-xl border px-2 py-4 sm:px-5">
      <div className="mono text-ink-2 border-edge-control flex flex-wrap justify-between gap-2 border-b border-dashed pb-3 text-xs">
        <span>RECEIPT · IDR</span>
        <span>{linear ? 'OCR ORDER →' : 'PAGE LAYOUT'}</span>
      </div>
      <div
        className="grid min-h-44 content-center gap-1.5 py-3 sm:gap-3"
        style={{ gridTemplateColumns }}
        aria-hidden="true"
      >
        {example.boxes.map((box, index) => (
          <div
            key={index}
            style={linear ? undefined : { gridColumn: box.column, gridRow: box.row }}
            className={
              'mono flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg border py-2 text-xs tabular-nums ' +
              (box.text.startsWith('TOTAL')
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-edge-control bg-sunken text-ink')
            }
          >
            <span className="text-ink-2">#{index + 1}</span>
            <span className="text-sm font-bold sm:text-base">{box.text}</span>
            <span className="text-ink-2">{box.score}</span>
          </div>
        ))}
      </div>
      <figcaption className="border-edge-control border-t border-dashed pt-3 text-sm">
        <span className="text-ink block">{linear ? example.order : example.layout}</span>
        <span aria-hidden="true" className="mt-1 block text-xs">
          Top number = OCR order · Bottom number = confidence
        </span>
        <span className="sr-only">
          {example.boxes
            .map(
              (box, index) =>
                'Box ' + (index + 1) + ', ' + box.text + ', confidence ' + box.score + '. ',
            )
            .join('')}
        </span>
      </figcaption>
    </figure>
  )
}

export function ReceiptReview() {
  const [example, setExample] = useState<Example>(examples[0])
  const [linear, setLinear] = useState(false)
  const [choice, setChoice] = useState<string | null>(null)

  function select(example: Example) {
    setExample(example)
    setLinear(false)
    setChoice(null)
  }

  return (
    <section
      id="receipt-review"
      aria-label="Synthetic receipt review"
      className="border-edge bg-sunken text-ink-2 scroll-mt-24 space-y-4 rounded-2xl border p-3 text-base leading-relaxed sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <div>
          <span className="mono text-accent text-xs tracking-wider">SYNTHETIC DEMO</span>
          <p className="text-ink font-semibold">Which amount belongs to TOTAL?</p>
        </div>
        <button
          type="button"
          onClick={() => select(examples[0])}
          className="text-ink-2 hover:text-ink min-h-11 px-1 text-sm underline underline-offset-4"
        >
          Reset demo
        </button>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Receipt example">
        {examples.map((item) => (
          <button
            type="button"
            key={item.name}
            className={control}
            aria-pressed={example.name === item.name}
            onClick={() => select(item)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Inspect boxes" className="grid grid-cols-2 gap-2">
        {['Receipt layout', 'OCR order'].map((label, index) => (
          <button
            type="button"
            key={label}
            className={control}
            aria-pressed={linear === (index === 1)}
            onClick={() => setLinear(index === 1)}
          >
            {label}
          </button>
        ))}
      </div>
      <Receipt example={example} linear={linear} />
      {example.change !== undefined ? (
        <>
          <fieldset className="min-w-0">
            <legend className="text-ink mb-2 text-sm font-semibold">Change given</legend>
            <div className="flex flex-wrap gap-2">
              {changeOptions.map((value) => (
                <button
                  type="button"
                  key={value ?? 'missing'}
                  className={control}
                  aria-pressed={example.change === value}
                  onClick={() => setExample(paymentExample(value))}
                >
                  {value === null ? 'Missing' : value.toLocaleString('en-US') + ' IDR'}
                </button>
              ))}
            </div>
          </fieldset>
          <div role="status" aria-atomic="true" className="border-accent border-l-2 pl-3 text-sm">
            {example.reason}
          </div>
        </>
      ) : (
        <>
          <div
            role="group"
            aria-label="Choose a candidate or flag the receipt"
            className="flex flex-wrap gap-2"
          >
            {example.choices.map(({ amount }) => (
              <button
                type="button"
                key={amount}
                className={control}
                aria-pressed={choice === amount}
                onClick={() => setChoice(amount)}
              >
                {amount}
              </button>
            ))}
            <button
              type="button"
              className={control}
              aria-pressed={choice === 'review'}
              onClick={() => setChoice('review')}
            >
              Flag for review
            </button>
          </div>
          <div role="status" aria-atomic="true" className="border-accent border-l-2 pl-3 text-sm">
            {choice === null ? (
              'Pick a candidate or flag the receipt to see why it needs review.'
            ) : (
              <>
                <span className="text-ink block font-semibold">
                  {choice === 'review'
                    ? 'This receipt needs a second look.'
                    : example.choices.find((item) => item.amount === choice)?.feedback}
                </span>
                {example.reason}
              </>
            )}
          </div>
        </>
      )}
      <p className="text-sm">
        Try the{' '}
        <a href="https://github.com/mekala27-45/pagebound/blob/ad59b33733a94657b8e21d308fb8bddd5c1ce84a/tests/unit/test_receipt_queue.py">
          review cases
        </a>{' '}
        and the{' '}
        <a href="https://github.com/mekala27-45/pagebound/blob/ad59b33733a94657b8e21d308fb8bddd5c1ce84a/tests/unit/test_receipt_review.py#L15-L38">
          payment tests
        </a>{' '}
        locally. No choice is saved or sent.
      </p>
    </section>
  )
}
