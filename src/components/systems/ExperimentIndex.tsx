'use client'

import { useState } from 'react'

const demos = [
  {
    name: 'CueTrace',
    source: 'engineering-lab/tree/main/projects/2026-12-26-cuetrace',
    stack: 'Speech recognition · WebVTT · JavaScript',
    topic: 'AI & ML',
    task: 'Separate caption errors from delays and review the words that changed.',
    href: 'https://mekala27-45.github.io/engineering-lab/2026-12-26-cuetrace/',
  },
  {
    name: 'KerfPlan',
    source: 'mekala27-45.github.io/tree/main/public/kerfplan',
    stack: 'Combinatorial optimization · Dynamic programming',
    topic: 'Operations',
    task: 'Fit six pieces into two bars and compare the layout with a greedy plan.',
    href: 'https://mekala27-45.github.io/kerfplan/',
  },
  {
    name: 'Rankshift',
    source: 'rankshift',
    stack: 'Node.js · JavaScript · Bootstrap inference',
    topic: 'AI & ML',
    task: 'Find the 21 queries that lost ground after a retrieval model improved on average.',
    href: 'https://mekala27-45.github.io/rankshift/',
  },
  {
    name: 'Millcheck',
    source: 'millcheck',
    stack: 'Python · NumPy · Neural networks · Calibration',
    topic: 'AI & ML',
    task: 'Choose 78 of 388 steel faults for review and see which mistakes get through.',
    href: 'https://mekala27-45.github.io/millcheck/',
  },
  {
    name: 'Depbrief',
    source: 'depbrief',
    stack: 'Go · JavaScript · Dependency analysis',
    topic: 'Systems',
    task: 'Decide which dependency to upgrade first and work through five review steps.',
    href: 'https://mekala27-45.github.io/depbrief/',
  },
  {
    name: 'EdgeVision',
    source: 'edge-vision',
    stack: 'Python · TypeScript · MobileNetV2',
    topic: 'AI & ML',
    task: 'Drag across the cat photo and see what the model calls it at 14 × 14.',
    href: 'https://mekala27-45.github.io/edge-vision/',
  },
  {
    name: 'MCP Retry Lab',
    source: 'mcp-retry-lab',
    stack: 'Python · SQLite · PostgreSQL',
    topic: 'Systems',
    task: 'Predict how many bookings survive a lost confirmation and a retry.',
    href: 'https://mekala27-45.github.io/mcp-retry-lab/',
  },
  {
    name: 'Hopmark',
    source: 'hopmark',
    stack: 'Node.js · JavaScript · HTTP · Network monitoring',
    topic: 'Systems',
    task: 'Compare the HTTP delay with a regional baseline on a request waterfall.',
    href: 'https://mekala27-45.github.io/hopmark/',
  },
  {
    name: 'Northstar SQL checks',
    source: 'northstar',
    stack: 'Python · DuckDB · FastAPI',
    topic: 'Data & SQL',
    task: 'Find the join that counts a payment twice.',
    href: 'https://mekala27-45.github.io/northstar/sql-check/',
  },
  {
    name: 'DataTrust SQL',
    source: 'datatrust-sql',
    stack: 'Python · DuckDB · SQL',
    topic: 'Data & SQL',
    task: 'Step through two refunds to find the first $100 overstatement.',
    href: 'https://mekala27-45.github.io/datatrust-sql/',
  },
  {
    name: 'StreamRecovery',
    source: 'stream-recovery',
    stack: 'Python · SQLite · Kafka',
    topic: 'Systems',
    task: 'Crash a payment consumer and see which balance survives.',
    href: 'https://mekala27-45.github.io/stream-recovery/',
  },
  {
    name: 'Two-database recovery',
    source: 'stream-recovery/tree/main/stream_recovery/outbox',
    stack: 'Python · SQLite · Transactional outbox',
    topic: 'Systems',
    task: 'Replay three crashes and trace the extra $75 in the ledger.',
    href: 'https://mekala27-45.github.io/stream-recovery/dual-store/#repeat_crash',
  },
  {
    name: 'Shardproof',
    source: 'engineering-lab/tree/main/projects/2026-12-23-shardproof',
    stack: 'Python · Deep learning · MLOps',
    topic: 'AI & ML',
    task: 'Crash training at step 97 and check whether the checkpoint restores the model.',
    href: 'https://mekala27-45.github.io/engineering-lab/2026-12-23-shardproof/',
  },
  {
    name: 'Counterfoil',
    source: 'engineering-lab/tree/main/projects/2026-12-22-counterfoil',
    stack: 'Java · Node.js · SQLite · FinOps',
    topic: 'Operations',
    task: 'Find two invoice errors that cancel out in the total for model usage.',
    href: 'https://mekala27-45.github.io/engineering-lab/2026-12-22-counterfoil/',
  },
  {
    name: 'Timeproof',
    source: 'engineering-lab/tree/main/projects/2026-12-21-timeproof',
    stack: 'Python · SQLite · Logistic regression',
    topic: 'Data & SQL',
    task: 'Replay a failure forecast without inspection data that arrived too late.',
    href: 'https://mekala27-45.github.io/engineering-lab/2026-12-21-timeproof/',
  },
  {
    name: 'Patchline',
    source: 'engineering-lab/tree/main/projects/2026-12-20-patchline',
    stack: 'Node.js · SQLite · Supply chain security',
    topic: 'Systems',
    task: 'Follow an urgent patch through the dependency graph and two approvals.',
    href: 'https://mekala27-45.github.io/engineering-lab/2026-12-20-patchline/',
  },
  {
    name: 'FrameFind',
    source: 'engineering-lab/tree/main/projects/2026-12-19-framefind',
    stack: 'JavaScript · TF-IDF · Image search',
    topic: 'AI & ML',
    task: 'Compare a duplicate bug report with its top screenshot match pixel by pixel.',
    href: 'https://mekala27-45.github.io/engineering-lab/2026-12-19-framefind/',
  },
  {
    name: 'Pagebound',
    source: 'pagebound',
    stack: 'Python · OCR · Tesseract',
    topic: 'AI & ML',
    task: 'Choose the right total from two readings of a receipt.',
    href: '/writing/pagebound-receipt-totals#receipt-review',
  },
  {
    name: 'Sheetwise',
    source: 'sheetwise',
    stack: 'Python · DuckDB · SQL',
    topic: 'Data & SQL',
    task: 'Pin a sales total, edit a source cell and trace the difference.',
    href: 'https://mekala27-45.github.io/sheetwise/',
  },
  {
    name: 'MetricQuery',
    source: 'metricquery',
    stack: 'Rust · SQLite · SQL',
    topic: 'Data & SQL',
    task: 'Ask for revenue by region and inspect the SQL behind the answer.',
    href: 'https://mekala27-45.github.io/metricquery/',
  },
  {
    name: 'Funnelpath',
    source: 'funnelpath',
    stack: 'Go · Event analytics',
    topic: 'Data & SQL',
    task: 'See who purchased after six hours and compare Free and Pro conversions.',
    href: 'https://mekala27-45.github.io/funnelpath/',
  },
  {
    name: 'ActionLedger',
    source: 'actionledger',
    stack: 'TypeScript · Text extraction',
    topic: 'Operations',
    task: 'Resolve conflicting owners in meeting notes and review the follow-up draft.',
    href: 'https://mekala27-45.github.io/actionledger/',
  },
  {
    name: 'Gatefold',
    source: 'turnaround/tree/main/gatefold',
    stack: 'JavaScript · Min-cost flow',
    topic: 'Operations',
    task: 'Assign airport gates, then replay a late arrival to see which flights lose a gate.',
    href: 'https://mekala27-45.github.io/turnaround/gatefold.html',
  },
  {
    name: 'Agent map',
    source: 'trajectory',
    stack: 'Python · Docker · OpenTelemetry',
    topic: 'AI & ML',
    task: 'Trace an error through two handoffs to the test runner in Trajectory.',
    href: 'https://mekala27-45.github.io/trajectory/agents/',
  },
  {
    name: 'Bookline',
    source: 'bookline',
    stack: 'Go · Scheduling',
    topic: 'Operations',
    task: 'Move an appointment from Tuesday to Thursday and see when the old slot reopens.',
    href: 'https://mekala27-45.github.io/bookline/',
  },
  {
    name: 'RepoPilot',
    source: 'repopilot',
    stack: 'Rust · Code search',
    topic: 'Systems',
    task: 'Inspect a Rust test patch and try applying it before approval.',
    href: 'https://mekala27-45.github.io/repopilot/',
  },
  {
    name: 'DocCite',
    source: 'doccite',
    stack: 'Rust · BM25 · Retrieval',
    topic: 'AI & ML',
    task: 'Ask a handbook question and jump to the exact passage behind each answer.',
    href: 'https://mekala27-45.github.io/doccite/',
  },
  {
    name: 'Sourcebrief',
    source: 'sourcebrief',
    stack: 'Go · Citation tracking',
    topic: 'Data & SQL',
    task: 'Remove the retailer listing and see why two conflicting prices become one.',
    href: 'https://mekala27-45.github.io/sourcebrief/',
  },
  {
    name: 'Draftdesk',
    source: 'draftdesk',
    stack: 'TypeScript · Fact checking',
    topic: 'Operations',
    task: 'Edit a sample reply and see which unsupported amounts block approval.',
    href: 'https://mekala27-45.github.io/draftdesk/',
  },
  {
    name: 'Ragwatch',
    source: 'ragwatch',
    stack: 'Python · DuckDB · RAG evaluation',
    topic: 'AI & ML',
    task: 'Test a quality threshold on paired retrieval runs and inspect the failing cases.',
    href: 'https://mekala27-45.github.io/ragwatch/',
  },
  {
    name: 'Cityflow',
    source: 'cityflow',
    stack: 'SQL · dbt · DuckDB-WASM · Parquet',
    topic: 'Data & SQL',
    task: 'Compare New York taxi trips by hour and trace the busiest routes.',
    href: 'https://mekala27-45.github.io/cityflow/',
  },
  {
    name: 'RoleMatch',
    source: 'rolematch',
    stack: 'Python · DuckDB · Text matching',
    topic: 'Operations',
    task: 'Check which skills a sample project history supports and find the gaps.',
    href: 'https://mekala27-45.github.io/rolematch/',
  },
  {
    name: 'InterviewLoop',
    source: 'interviewloop',
    stack: 'TypeScript · Node.js',
    topic: 'Operations',
    task: 'Practice a technical answer and see which follow-up your wording triggers.',
    href: 'https://mekala27-45.github.io/interviewloop/',
  },
]

const topics = ['All demos', 'AI & ML', 'Data & SQL', 'Systems', 'Operations']

export function ExperimentIndex() {
  const [topic, setTopic] = useState(topics[0])
  const [query, setQuery] = useState('')
  const words = query.toLowerCase().trim().split(/\s+/)
  const shown = demos.filter((demo) => {
    if (topic !== topics[0] && demo.topic !== topic) return false
    // Searching for SQL should skip Go projects that only share the Data & SQL category.
    const category = demo.topic === 'Data & SQL' ? 'Data' : demo.topic
    const repo = demo.source.split('/')[0]
    const text = [demo.name, demo.task, category, demo.stack, repo].join(' ').toLowerCase()
    const tokens = text.split(/[^a-z0-9]+/)
    return words.every((word) => {
      if (word === 'networking') return text.includes('network')
      if (word === 'ai' || word === 'ml' || word === 'go') return tokens.includes(word)
      return text.includes(word)
    })
  })

  return (
    <section
      id="experiments"
      aria-labelledby="experiment-title"
      className="border-edge mt-10 border-t pt-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 id="experiment-title" className="text-ink font-display text-2xl font-semibold">
          Try an experiment
        </h3>
        <div role="group" aria-label="Filter experiments" className="flex flex-wrap gap-1">
          {topics.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === topic}
              onClick={() => setTopic(name)}
              className="text-ink-2 hover:text-accent aria-pressed:border-accent aria-pressed:text-accent min-h-11 border-b-2 border-transparent px-3 text-sm font-medium"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 mb-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <input
          type="search"
          aria-label="Search by skill, project or task"
          placeholder="Search by skill, project or task"
          className="border-edge text-ink min-h-11 w-full border bg-transparent px-3 sm:w-80"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p role="status" className="text-ink-2 text-sm">
          Showing {shown.length} of {demos.length} demos
        </p>
        {(query || topic !== topics[0]) && (
          <button
            type="button"
            className="text-accent min-h-11 text-sm underline underline-offset-4"
            onClick={() => {
              setQuery('')
              setTopic(topics[0])
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {!shown.length && (
        <p className="text-ink-2 py-4">No matching demos. Clear filters to see all experiments.</p>
      )}
      <ul className="border-edge divide-edge divide-y border-y">
        {shown.map(({ name, task, href, stack, source }) => (
          <li
            key={name}
            className="hover:bg-sunken grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 sm:px-3"
          >
            <a
              href={href}
              className="group grid min-h-11 items-center gap-x-4 gap-y-1 sm:grid-cols-[13rem_1fr]"
            >
              <span className="text-accent font-semibold group-hover:underline">
                {name} <span aria-hidden>↗</span>
              </span>
              <span className="text-ink-2 text-sm leading-relaxed">{task}</span>
              <span className="text-ink-2 text-xs leading-relaxed sm:col-start-2">{stack}</span>
            </a>
            <a
              href={`https://github.com/mekala27-45/${source}`}
              aria-label={`Code for ${name} on GitHub`}
              className="text-ink-2 hover:text-accent flex min-h-11 min-w-11 items-center justify-center text-sm underline underline-offset-4"
            >
              Code
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
