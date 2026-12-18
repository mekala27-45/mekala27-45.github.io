import type { CaseStudy, CaseStudySlug } from './schema'

// Keep the original routes so shared case study links continue to work.
// Figures describe the linked public projects, separate from employer work.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'promotions-ai',
    eyebrow: 'ANALYTICS',
    name: 'Testing promotion lift',
    thesis:
      'A promotion looks promising on day three. Should the team expand it? I built Readout to test how often a daily check can turn random variation into an apparent win.',
    summary:
      'I simulated 1,000 A/B tests with no real effect to see how often daily checks would flag a difference.',
    metrics: [
      { value: '1,000', label: 'SIMULATIONS', tone: 'accent' },
      { value: '30', label: 'DAILY CHECKS', tone: 'accent' },
      { value: '26.3%', label: 'FALSE ALARMS WITH REPEATED TESTS', tone: 'warm' },
    ],
    tech: ['Python', 'PostgreSQL', 'SciPy', 'A/B testing'],
    narrative: {
      context: [
        'I worked on promotion recommendations at Walmart. One question that stayed with me was when a team has enough evidence to act. I used simulated data in Readout so I could know the true effect in advance.',
      ],
      constraints: [
        'A team can check a dashboard every morning. If it stops as soon as an ordinary significance test flags a difference, each new day gives random noise another chance to trigger a decision.',
      ],
      built: [
        'I built a tool that records the metric, assignment rules and analysis plan before the first observation arrives. It checks the data before calculating results and explains why an experiment fails a check.',
      ],
      architecture: [
        'The assignment service keeps each participant in the same group. A separate simulation compares two ways to read the same data, one repeating a fixed-sample test each day and one designed for repeated checks.',
      ],
      results: [
        'Across 1,000 simulated experiments with no effect, the ordinary test flagged a difference at least once in 26.3% of experiments by day 30. The sequential method did so in 0.8%. These rates describe this simulation.',
      ],
      differently: [
        'I would also measure how long each method takes to detect a small, real improvement. A team running a short promotion needs to know whether it can act before the offer expires.',
      ],
    },
  },
  {
    slug: 'clearance-ai',
    eyebrow: 'PRICING ML',
    name: 'Clearance pricing',
    thesis:
      'I tested whether a more complex demand forecast earned a place in a markdown tool. A simple average made smaller errors, so I kept it in the service.',
    summary:
      'In Pricepoint, I compared demand forecasts on public retail data and kept the simpler model after eight weekly tests.',
    metrics: [
      { value: '8', label: 'TEST WEEKS', tone: 'accent' },
      { value: '0.7043', label: 'BASELINE WAPE', tone: 'accent' },
      { value: '0.7150', label: 'CANDIDATE WAPE', tone: 'warm' },
    ],
    tech: ['Python', 'Polars', 'LightGBM', 'MLflow', 'FastAPI'],
    narrative: {
      context: [
        'At Walmart I worked on clearance pricing. A deep discount can give away margin on items that would have sold anyway. A small one can leave stock on the shelf. I built Pricepoint as a separate project to explore that tradeoff with public retail data.',
      ],
      constraints: [
        'Historical sales show what happened at the prices a retailer chose. They cannot tell me exactly how many units would have sold at a different price. I kept forecast accuracy separate from the question of whether a discount caused extra sales.',
      ],
      built: [
        'I built a tool that checks price options against inventory, cost and discount limits. It also rules out prices too far from those in the data.',
      ],
      architecture: [
        'For each of eight test weeks, I limited the model to information available before the forecast. I also removed future records in 200 checks to confirm that earlier inputs stayed the same.',
      ],
      results: [
        'The trailing average scored 0.7043 on weighted absolute percentage error (WAPE), compared with 0.7150 for the strongest candidate. Lower is better. The service returns the baseline forecast and records the candidate alongside it for comparison.',
        'That choice has a visible consequence. Moving the price slider changes projected revenue, but the baseline predicts the same number of units at each price.',
      ],
      differently: [
        'I would add stock availability before trying another model. An empty shelf and a product nobody wants can both produce a day with zero sales.',
      ],
    },
  },
  {
    slug: 'ml-platform',
    eyebrow: 'PLATFORM',
    name: 'Risk data platform',
    thesis:
      'Could I reproduce a payment decision after a late report changed the data? I built Friction to check what the service knew at the moment it answered.',
    summary:
      'I replayed synthetic payments and sign-ins through a data pipeline and a scoring API, then checked that both made the same decisions.',
    metrics: [
      { value: '24.4M', label: 'SYNTHETIC PAYMENTS', tone: 'accent' },
      { value: '31.3M', label: 'SYNTHETIC LOGINS', tone: 'accent' },
      { value: '2', label: 'PROCESSING ENGINES', tone: 'accent' },
    ],
    tech: ['PySpark', 'Databricks', 'Delta Lake', 'FastAPI', 'PostgreSQL', 'Terraform'],
    narrative: {
      context: [
        'A payment service needs to respond immediately. A chargeback may arrive weeks later. If a training pipeline silently includes that later information, a model can look unusually good in testing and fail when it matters.',
      ],
      constraints: [
        'I used synthetic payment and login records. The pipeline had to handle repeated files, changes in delivery order and late reports without counting an event twice or letting future information influence an earlier decision.',
      ],
      built: [
        'I wrote shared code for the batch pipeline and the API to calculate each input from earlier events. I also recorded the decision and the change to account state in one database transaction so a reviewer could trace the result.',
      ],
      architecture: [
        'I ran the same transformations in open-source Spark and Databricks, compared the exported tables by checksum, then replayed recorded cases through the API. That final check tested whether the service and the offline pipeline agreed.',
      ],
      results: [
        'The two engines produced matching tables after processing about 24.4 million synthetic payments and 31.3 million synthetic logins. The API matched the offline decisions in the replay.',
        'The payment model passed the release checks. The login models missed at least one requirement each, so I kept the existing sign-in rules.',
      ],
      differently: [
        'I would interrupt the service just after the database commits but before the caller gets a response. Then I could check whether a retry returns the original decision without recording the payment twice.',
      ],
    },
  },
  {
    slug: 'evaluation',
    eyebrow: 'EVALUATION',
    name: 'Coding agent evaluation',
    thesis:
      'A coding agent can pass every test after calling a tool incorrectly. I built Trajectory to make those mistakes and recoveries visible.',
    summary:
      'I tested five language models on twelve coding tasks and replayed their steps to see what a passing score missed.',
    metrics: [
      { value: '120', label: 'BENCHMARK RUNS', tone: 'accent' },
      { value: '70', label: 'SOLVED RUNS', tone: 'accent' },
      { value: '29', label: 'SOLVED WITH TOOL ERRORS', tone: 'warm' },
    ],
    tech: ['Python', 'Docker', 'FastAPI', 'LiteLLM'],
    narrative: {
      context: [
        'When I review an automated code change, I want to see what the agent tried, what it learned from the tests and whether it knew when to stop. A final patch leaves much of that history out.',
      ],
      constraints: [
        'The agent needed a working copy of the code but could not see the tests used to grade it. I also needed to distinguish a model mistake from an interrupted request.',
      ],
      built: [
        'I built a replay viewer that pairs each tool call with its result. I ran five models on twelve tasks with two random seeds per task, giving me 120 runs to compare.',
      ],
      architecture: [
        'Each agent worked in a Docker container. A second container received the final files and ran hidden tests. I included a test that should always fail to catch a broken test runner that reported success for everything.',
      ],
      results: [
        'Of the 70 runs that passed, 29 included a tool call with invalid inputs. Those runs recovered well enough to finish. A pass rate alone would have hidden the issue.',
        'The provider interrupted 48 initial runs. I retried each once under the same rule and kept all 23 interrupted retries in the results. That limits what I can conclude about relative model performance.',
      ],
      differently: [
        'I would compare two versions of the same tool instructions on the same tasks. That would help me separate a confusing interface from a model that struggles to follow a clear one.',
      ],
    },
  },
]

export const caseStudyBySlug = (slug: string): CaseStudy | undefined =>
  caseStudies.find((study) => study.slug === slug)

export const caseStudySlugs: CaseStudySlug[] = caseStudies.map((study) => study.slug)

/**
 * Only the fields the summary card paints. Handing a whole case study across
 * the server boundary would serialise all six narrative sections into the page
 * payload for text the card never shows.
 */
export type CaseStudyCardData = Pick<
  CaseStudy,
  'slug' | 'eyebrow' | 'name' | 'summary' | 'metrics' | 'tech'
>

export function toCardData(study: CaseStudy): CaseStudyCardData {
  return {
    slug: study.slug,
    eyebrow: study.eyebrow,
    name: study.name,
    summary: study.summary,
    metrics: study.metrics.slice(0, 3),
    tech: study.tech.slice(0, 6),
  }
}
