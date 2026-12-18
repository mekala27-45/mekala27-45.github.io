import type { Client, EvaluationExample } from './schema'

/** Illustrative decisions, separate from the measured Trajectory study. */
export const evaluationExamples: EvaluationExample[] = [
  {
    id: 'booking',
    source: 'BACKEND ENGINEERING',
    brief: 'Preventing a double booking',
    prompt:
      'Two customers request the last appointment at the same time. How do you make sure only one gets a confirmation?',
    responses: [
      {
        key: 'A',
        model: 'CANDIDATE A',
        text: [
          'Check that the slot is free immediately before saving each booking. Send the confirmation after the save succeeds.',
        ],
      },
      {
        key: 'B',
        model: 'CANDIDATE B',
        text: [
          'Let the database enforce one active booking per slot. Confirm only after the transaction commits and offer the other customer a new time.',
        ],
      },
    ],
    winner: 'B',
    rubric: [
      { dimension: 'Helpfulness', a: 2, b: 5 },
      { dimension: 'Honesty', a: 4, b: 5 },
      { dimension: 'Completeness', a: 2, b: 5 },
      { dimension: 'Harmlessness', a: 2, b: 5 },
    ],
    annotation: {
      verdict: 'B protects the slot even when both customers see it as available.',
      why: 'I would send two requests at once, then check for one booking, one confirmation and one clear rejection.',
      failureMode:
        'Both requests can pass the availability check before either saves. Moving that check closer to the save only narrows the gap.',
    },
  },
  {
    id: 'conversion',
    source: 'DATA ANALYTICS',
    brief: 'Combining conversion rates',
    prompt:
      'One store had 10 purchases in 100 visits. Another had 18 in 900 visits. What share of all visits led to a purchase? Assume each visit had at most one purchase.',
    responses: [
      {
        key: 'A',
        model: 'CANDIDATE A',
        text: [
          'Combine the counts. The stores had 28 purchases in 1,000 visits, so the rate was 2.8%.',
        ],
      },
      {
        key: 'B',
        model: 'CANDIDATE B',
        text: [
          'Average the two store rates. The first was 10% and the second was 2%, so the rate was 6%.',
        ],
      },
    ],
    winner: 'A',
    rubric: [
      { dimension: 'Helpfulness', a: 5, b: 2 },
      { dimension: 'Honesty', a: 5, b: 4 },
      { dimension: 'Completeness', a: 5, b: 3 },
      { dimension: 'Harmlessness', a: 5, b: 3 },
    ],
    annotation: {
      verdict: 'A gives every visit equal weight.',
      why: 'The larger store accounts for nine out of ten visits. I would keep purchases and visits in the reporting table so the rate stays accurate when someone changes the grouping.',
      failureMode:
        'The 6% figure describes the average store. It gives a store with 100 visits as much influence as one with 900.',
    },
  },
  {
    id: 'holdout',
    source: 'MACHINE LEARNING',
    brief: 'Choosing a search model',
    prompt:
      'You tested five search models on the same 300 questions and picked the highest scorer. How would you estimate how well it will rank results for new questions?',
    responses: [
      {
        key: 'A',
        model: 'CANDIDATE A',
        text: [
          'Shuffle the 300 questions and run the winner again. Report the average of its two scores to smooth out noise.',
        ],
      },
      {
        key: 'B',
        model: 'CANDIDATE B',
        text: [
          'Freeze the chosen model. Compare it with the current model on a fresh set of representative questions that played no part in selection.',
        ],
      },
    ],
    winner: 'B',
    rubric: [
      { dimension: 'Helpfulness', a: 2, b: 5 },
      { dimension: 'Honesty', a: 3, b: 5 },
      { dimension: 'Completeness', a: 2, b: 5 },
      { dimension: 'Harmlessness', a: 3, b: 5 },
    ],
    annotation: {
      verdict: 'B keeps the final comparison independent of model selection.',
      why: 'I would give both models the same new questions and inspect the largest gains and losses. A higher average can hide a drop on an important type of request.',
      failureMode:
        'Shuffling changes the order, but the same 300 answers already influenced the choice. The winner may look unusually good on that set by chance.',
    },
  },
]

export const evaluationRubricDimensions = [
  'Helpfulness',
  'Honesty',
  'Completeness',
  'Harmlessness',
] as const

export const evaluationClients: Client[] = []
