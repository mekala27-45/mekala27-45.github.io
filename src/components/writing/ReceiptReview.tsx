'use client'

import { useState } from 'react'

import styles from './ReceiptReview.module.css'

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

function Receipt({
  example,
  linear,
  choice,
  cursor,
  onTrace,
}: {
  example: Example
  linear: boolean
  choice: string | null
  cursor: number
  onTrace: (position: number) => void
}) {
  const { boxes } = example
  const columns = Math.max(...boxes.map((box) => box.column))
  const current = boxes[cursor]
  const label = boxes.find((box) => box.text.startsWith('TOTAL'))
  const firstOnLine = boxes.filter(
    (box) => box.row === label?.row && box.column > (label?.column ?? 0),
  )
  const afterLabel = boxes[boxes.findIndex((box) => box.text.startsWith('TOTAL')) + 1]
  return (
    <div>
      <figure className={styles.paper}>
        <div className={styles.slipTitle}>PAGEBOUND</div>
        <div className={styles.till}>
          <span>Sample · IDR</span>
          <span>{linear ? 'OCR order' : 'Printed rows'}</span>
        </div>
        <div
          aria-hidden="true"
          className={styles.boxes}
          data-linear={linear}
          style={{ gridTemplateColumns: linear ? '1fr' : 'repeat(' + columns + ', minmax(0,1fr))' }}
        >
          {boxes.map((box, index) => {
            const digits = box.text.replaceAll('.', '')
            const match = choice !== null && choice.replace(/[^0-9]/g, '') === digits
            return (
              <div
                key={index}
                className={styles.box}
                data-ink={cursor === index}
                data-choice={match}
                style={linear ? undefined : { gridColumn: box.column, gridRow: box.row }}
              >
                <span>#{index + 1}</span>
                <b>{box.text}</b>
                <span>{box.score}</span>
              </div>
            )
          })}
        </div>
        <figcaption>
          {linear ? example.order : example.layout}
          <span className={styles.key}># = scan order · decimal = confidence</span>
          <span className="sr-only">
            {boxes
              .map(
                (box, index) =>
                  'Box ' + (index + 1) + ', ' + box.text + ', confidence ' + box.score + '. ',
              )
              .join('')}
          </span>
        </figcaption>
      </figure>
      <div className={styles.trace} role="group" aria-label="Follow the scan">
        <button
          type="button"
          aria-label="Previous box"
          onClick={() => onTrace((cursor + boxes.length - 1) % boxes.length)}
        >
          ←
        </button>
        <span aria-live="polite" aria-atomic="true">
          Box {cursor + 1} of {boxes.length} · {current?.text}
          <small>
            Row {current?.row}, column {current?.column} · {current?.score}
          </small>
        </span>
        <button
          type="button"
          aria-label="Next box"
          onClick={() => onTrace((cursor + 1) % boxes.length)}
        >
          →
        </button>
      </div>
      <details className={styles.checks}>
        <summary>Compare readings</summary>
        <dl>
          <div>
            <dt>After TOTAL in the scan</dt>
            <dd>{afterLabel?.text}</dd>
          </div>
          <div>
            <dt>Right of TOTAL on paper</dt>
            <dd>{firstOnLine.map((b) => b.text).join(' and ')}</dd>
          </div>
        </dl>
      </details>
    </div>
  )
}

export function ReceiptReview() {
  const [example, setExample] = useState<Example>(examples[0])
  const [linear, setLinear] = useState(false)
  const [choice, setChoice] = useState<string | null>(null)
  const [cursor, setCursor] = useState(0)

  function select(next: Example) {
    setExample(next)
    setLinear(false)
    setChoice(null)
    setCursor(0)
  }

  function mark(amount: string) {
    setChoice(amount)
    const index = example.boxes.findIndex(
      (box) => box.text.replaceAll('.', '') === amount.replace(/[^0-9]/g, ''),
    )
    if (index >= 0) setCursor(index)
  }

  const ready = example.change !== undefined || choice !== null
  const confirmed = example.change === 80000
  const feedback = example.choices.find((item) => item.amount === choice)?.feedback
  return (
    <section id="receipt-review" aria-label="Synthetic receipt review" className={styles.desk}>
      <div className={styles.top}>
        <div>
          <span className={styles.label}>Pagebound / Synthetic receipts</span>
          <p>Which amount belongs to TOTAL?</p>
        </div>
        <button type="button" onClick={() => select(examples[0])}>
          Reset demo
        </button>
      </div>

      <div role="group" aria-label="Receipt example" className={styles.tabs}>
        {examples.map((item, index) => (
          <button
            type="button"
            key={item.name}
            aria-pressed={example.name === item.name}
            onClick={() => select(item)}
          >
            <span aria-hidden="true">0{index + 1}</span>
            {item.name}
          </button>
        ))}
      </div>

      <div className={styles.workspace}>
        <div className={styles.inspect}>
          <div className={styles.mode} role="group" aria-label="Inspect boxes">
            {['Receipt layout', 'OCR order'].map((name, i) => (
              <button
                type="button"
                key={name}
                aria-pressed={linear === (i === 1)}
                onClick={() => setLinear(i === 1)}
              >
                {name}
              </button>
            ))}
          </div>
          <Receipt
            key={example.name}
            {...{ example, linear, choice, cursor }}
            onTrace={setCursor}
          />
        </div>

        <div className={styles.note}>
          <span className={styles.label}>Reviewer’s copy</span>
          <p className={styles.hint}>
            Use the arrows to follow the blue circle through the scan. Compare its position with
            TOTAL.
          </p>
          {example.change !== undefined ? (
            <fieldset>
              <legend>Change given</legend>
              <div className={styles.actions}>
                {changeOptions.map((value) => (
                  <button
                    type="button"
                    key={value ?? 'missing'}
                    aria-pressed={example.change === value}
                    onClick={() => {
                      setExample(paymentExample(value))
                      setCursor(0)
                    }}
                  >
                    {value === null ? 'Missing' : value.toLocaleString('en-US') + ' IDR'}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : (
            <div
              role="group"
              aria-label="Choose a candidate or flag the receipt"
              className={styles.actions}
            >
              {example.choices.map(({ amount }) => (
                <button
                  type="button"
                  key={amount}
                  aria-pressed={choice === amount}
                  onClick={() => mark(amount)}
                >
                  {amount}
                </button>
              ))}
              <button
                type="button"
                aria-pressed={choice === 'review'}
                onClick={() => setChoice('review')}
              >
                Flag for review
              </button>
            </div>
          )}

          <div role="status" aria-atomic="true" className={styles.decision}>
            {ready ? (
              <>
                <span className={styles.stamp} data-confirmed={confirmed}>
                  {confirmed ? 'Confirmed' : 'Review needed'}
                </span>
                {choice !== null && (
                  <b>{choice === 'review' ? 'This receipt needs a second look.' : feedback}</b>
                )}
                {example.reason}
              </>
            ) : (
              'Pick a candidate or flag the receipt to see why it needs review.'
            )}
          </div>
        </div>
      </div>
      <p className={styles.foot}>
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
