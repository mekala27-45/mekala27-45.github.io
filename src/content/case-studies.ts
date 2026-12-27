import type { CaseStudy, CaseStudySlug } from './schema'

// Keep the original routes so shared case study links continue to work.
// Figures describe the linked public projects, separate from employer work.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'stream-recovery',
    eyebrow: 'PLATFORM',
    name: 'The queue was empty. The balance was wrong.',
    thesis:
      'A worker delivered a $25 payment four times. The sender eventually marked the job complete. I used the receiving ledger to find the extra $75.',
    summary:
      'I forced a worker to exit at transaction boundaries and checked both databases after every recovery.',
    metrics: [
      { value: '14', label: 'FORCED EXITS', tone: 'warm' },
      { value: '3/8', label: 'NAIVE TRIALS CORRECT', tone: 'warm' },
      { value: '8/8', label: 'RECEIPT TRIALS CORRECT', tone: 'accent' },
    ],
    tech: ['Python', 'SQLite', 'Transactional outbox', 'Fault injection'],
    narrative: {
      context: [
        'Five synthetic events should leave $50 in account A and $32.50 in account B. I wanted to see what happens if a ledger records a payment and the worker dies before the sender saves the acknowledgement.',
      ],
      constraints: [
        'The sender and receiver use separate databases. The sender cannot distinguish a lost acknowledgement from a failed write. Skipping the retry risks losing money from the record. Retrying risks posting it twice.',
      ],
      built: [
        'I ran the same eight scenarios against two receivers. One posted every delivery. The other stored a receipt keyed by event ID in the same transaction as the posting. A repeated ID with a different payload went to conflict review.',
      ],
      architecture: [
        'The sender keeps pending work in an outbox. A worker delivers an event and saves its progress after the receiver commits. I forced process exits around both commits, then restarted from durable state. A separate calculation supplied the expected balances.',
      ],
      results: [
        'Every queue drained. The first receiver matched the reference in three trials. The receipt-based receiver matched it in all eight. In the repeated crash scenario, account B ended at $107.50 on the first receiver and $32.50 on the second.',
        'The replay isolates a lost acknowledgement on local SQLite databases. It cannot establish how an external payment provider behaves after a timeout.',
      ],
      differently: [
        'I would replay an event after its receipt expires. That would show how the longest retry delay should constrain retention and when a worker needs to stop for reconciliation.',
      ],
    },
  },
  {
    slug: 'rankshift',
    eyebrow: 'EVALUATION',
    name: 'Which searches paid for the gain?',
    thesis:
      'A better average can still leave a search team with a difficult release decision. I measured how much of the total decline came from a handful of queries.',
    summary:
      'Nine searches accounted for 71.4% of the lost ranking credit across 300 paired queries. I used that concentration to prioritize review.',
    metrics: [
      { value: '21', label: 'QUERIES WITH LOSSES', tone: 'warm' },
      { value: '9', label: 'LOSSES OF AT LEAST 0.10', tone: 'warm' },
      { value: '71.4%', label: 'SHARE OF GROSS LOSS', tone: 'accent' },
    ],
    tech: ['JavaScript', 'Information retrieval', 'nDCG@10', 'Paired evaluation'],
    narrative: {
      context: [
        'The Hardcase benchmark showed an increase in average ranking quality. A reviewer with time for only a few searches needed to know where the model gave up the most credit.',
      ],
      constraints: [
        'The paired scores have query IDs and group labels. They do not contain traffic volumes or user outcomes. Each question gets equal weight, and the review order reflects score loss alone.',
      ],
      built: [
        'For each query I subtracted the candidate score from the baseline and kept only positive differences. I sorted those losses from largest to smallest and divided each running total by the sum of all losses.',
      ],
      architecture: [
        'The evaluator checks unique IDs and bounded scores before comparing pairs. The release rule counts large losses. A separate review calculation measures their size. The two questions need different denominators.',
      ],
      results: [
        'Of 300 queries, 39 improved, 240 stayed level and 21 declined. Query 729 dropped from 1.0000 to 0.6309. That single change explains 18.2% of all lost credit. The largest five explain 46.4% and the largest nine explain 71.4%.',
        'Query 452 lost all its previous credit, but its starting score was only 0.1772. Ranking by percentage loss would put it ahead of query 729. The absolute loss puts it second.',
      ],
      differently: [
        'I would ask a reviewer to compare the ranked papers for these IDs and label the failure modes. A score change alone cannot distinguish a missing result from a relevant paper moving down the list.',
      ],
    },
  },
  {
    slug: 'frontdesk',
    eyebrow: 'PLATFORM',
    name: 'One appointment, fifty requests',
    thesis:
      'Two customers can choose different start times and still need the same clinician at the same moment. That changed where I put the lock.',
    summary:
      'I tested overlapping appointments, concurrent booking attempts and duplicate webhook deliveries against PostgreSQL.',
    metrics: [
      { value: '50', label: 'CONCURRENT CLAIMS', tone: 'accent' },
      { value: '1', label: 'BOOKING ROW', tone: 'accent' },
      { value: '49', label: 'REJECTED CLAIMS', tone: 'warm' },
    ],
    tech: ['FastAPI', 'PostgreSQL', 'Transactions', 'Docker'],
    narrative: {
      context: [
        'Consider a 45-minute visit starting at nine and a 30-minute visit starting at half past nine. The start times differ, yet the appointments overlap for 15 minutes. A unique key on provider and start time would accept both.',
      ],
      constraints: [
        'The time between seeing an opening and confirming it is long enough for someone else to book. A second complication arrives after confirmation. The messaging provider can deliver the same request twice.',
      ],
      built: [
        'I made the availability check part of the booking transaction. I also recorded inbound messages so the application could recognize a replay after a restart.',
      ],
      architecture: [
        'A booking request locks the provider first. Once it holds that lock, it checks for conflicts and commits the booking together with an outbox entry. The next request for that provider can then see the committed appointment. This serializes even unrelated times for a busy provider.',
      ],
      results: [
        'In a local run, 50 requests claimed the same slot. The API confirmed one and rejected 49. I checked PostgreSQL independently and found one booking row. This measured contention on one slot. It does not estimate public API latency.',
        'A separate replay test delivered the same message twice. After the application restarted, the database contained one inbound record and one booking. The retry produced no additional outbound message.',
      ],
      differently: [
        'I would compare provider locking with a database exclusion constraint on time ranges. I would vary the share of overlapping requests and measure lock waits for customers choosing unrelated hours.',
      ],
    },
  },
  {
    slug: 'northstar',
    eyebrow: 'ANALYTICS',
    name: 'The month I left out of growth',
    thesis:
      'August had R$838,576.64 in observed delivered sales. A monthly growth chart would have treated every quiet day as evidence about demand. The source could not support that assumption.',
    summary:
      'I kept partial sales visible while withholding growth rates for periods with sparse data or unresolved deliveries.',
    metrics: [
      { value: '6,512', label: 'AUGUST ORDERS PLACED', tone: 'accent' },
      { value: '10', label: 'DAILY PURCHASE FLOOR', tone: 'warm' },
      { value: '96,470', label: 'DELIVERED IN DATASET', tone: 'accent' },
    ],
    tech: ['DuckDB', 'dbt', 'SQL', 'Olist'],
    narrative: {
      context: [
        'An analyst comparing August 2018 with July might see a slowdown. Before interpreting that movement, I needed to answer two questions. Did the source capture enough purchases each day? Had those orders had enough time to arrive?',
      ],
      constraints: [
        'A month can easily exceed a minimum order count while missing the last few days. Pending deliveries create a different problem. A complete purchase feed can still understate the eventual delivered value.',
      ],
      built: [
        'I kept observed value, a source coverage flag and a delivery maturity flag together. A reader can inspect a rejected period and see which rule failed without losing the underlying amount.',
      ],
      architecture: [
        'I aggregate item values at order level before counting orders. The monthly comparison requires complete calendar periods, at least ten accepted purchases per day, mature outcomes and at least 100 orders in both months. The weekly view checks coverage independently.',
      ],
      results: [
        'August recorded 6,512 placed orders. Its sparse-source flag was set and its delivery censoring flag was clear. The monthly growth cell stayed blank. In the same snapshot, the week starting August 20 qualified and showed R$125,413 in delivered sales.',
      ],
      differently: [
        'A quiet day can be genuine. I would compare the purchase floor with source arrival logs and replay known outages to measure how often the rule hides a valid comparison.',
      ],
    },
  },
  {
    slug: 'hardcase',
    eyebrow: 'EVALUATION',
    name: 'Ranking scientific papers',
    thesis:
      'A search model improved its average ranking score. I wanted to know how much of that gain would survive a different mix of related questions.',
    summary:
      'I compared two encoders on 300 held-out questions and kept related queries together when estimating uncertainty.',
    metrics: [
      { value: '300', label: 'HELD-OUT QUERIES', tone: 'accent' },
      { value: '0.6602', label: 'TUNED NDCG@10', tone: 'accent' },
      { value: '+0.0151', label: 'PAIRED GAIN', tone: 'warm' },
    ],
    tech: ['Python', 'Contrastive learning', 'ONNX', 'Retrieval evaluation'],
    narrative: {
      context: [
        'A reader usually sees only the first few search results. Moving a relevant paper from tenth place to second can help even when the set of papers stays the same. I used nDCG@10 because it rewards relevant papers more when they appear near the top.',
      ],
      constraints: [
        'Related questions can move together. Treating every query as independent would ignore that shared variation. I also needed to keep model selection separate from the final comparison.',
      ],
      built: [
        'I trained candidates with contrastive examples and teacher scores, selected a checkpoint on validation queries and froze its export before opening the test labels. The original encoder provided a baseline for each query.',
      ],
      architecture: [
        'The offline evaluator scored both rankings against the same relevance judgments. I subtracted the baseline score from the candidate score for each query, then resampled whole groups to estimate uncertainty. A separate path serves the exported model for interactive search.',
      ],
      results: [
        'The original encoder averaged 0.6451 and the selected candidate averaged 0.6602. The grouped 95% bootstrap interval for the difference ran from +0.0058 to +0.0254. That supports a gain on this benchmark. It cannot tell me how much credit belongs to the choice of negative examples.',
        'A live query lets a reader inspect rank changes. Without judgments for that query, I cannot score whether those changes helped.',
      ],
      differently: [
        'I would hold the training budget, initial weights and query groups fixed, then vary only the negative sampler across several seeds. That would let me test the training decision behind the gain.',
      ],
    },
  },
  {
    slug: 'cityflow',
    eyebrow: 'PLATFORM',
    name: 'Accounting for a billion trips',
    thesis:
      'A trip can belong in the citywide total even when there is nowhere to draw it on a map. I made that distinction visible from ingestion through the browser.',
    summary:
      'I reconciled 144 NYC trip files and separated rejected rows from valid trips with unknown locations.',
    metrics: [
      { value: '144', label: 'SOURCE FILES', tone: 'accent' },
      { value: '1.004B', label: 'ACCEPTED ROWS', tone: 'accent' },
      { value: '0.7867%', label: 'QUARANTINED', tone: 'warm' },
    ],
    tech: ['Python', 'DuckDB', 'dbt', 'Parquet', 'WebAssembly'],
    narrative: {
      context: [
        'A dashboard can lose trips by joining its fact table to a map. New York City records use pickup codes 264 and 265 for unknown locations. Those codes have no polygon, yet the rides still happened.',
      ],
      constraints: [
        'The January 2021 through December 2024 release spans three services and five schema vintages. Even capitalization changed. Yellow taxi files began using Airport_fee in February 2023. The database could read the field, but a case-sensitive schema check would have stopped the import.',
      ],
      built: [
        'I checked Parquet footers before loading rows and aligned the column comparison with DuckDB while retaining a record of spelling changes. A separate quarantine records why a rejected row failed. Unknown locations stay in the fact table.',
      ],
      architecture: [
        'The warehouse publishes smaller aggregate tables for the browser. DuckDB running in WebAssembly reads the Parquet files. The map uses only zones with geometry and displays the excluded share. Selecting a zone highlights its pickup count without changing the citywide filters.',
      ],
      results: [
        'The ledger balances exactly. Of 1,012,369,990 input rows, 1,004,405,361 landed in the warehouse and 7,964,629 went to quarantine. Those rejected rows are separate from the valid rides that cannot appear on a map.',
        'To check the distinction, pin JFK Airport in Geography and switch off for-hire vehicles. The count and ranking update while the airport stays selected.',
      ],
      differently: [
        'I would track the unknown-location share by service and month. A sudden increase could make a neighborhood look quieter even when citywide demand holds steady.',
      ],
    },
  },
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
        'Imagine a team deciding whether to extend a discount to more stores. It can wait for the full experiment or act on an early signal. I used simulated data with no treatment effect, so every apparent win would be a false alarm.',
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
        'A deep discount can give away margin on items that would have sold anyway. A small one can leave stock on the shelf. I built Pricepoint to explore that tradeoff with public retail data.',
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
