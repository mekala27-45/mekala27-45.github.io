export const projects = [
  {
    name: 'Frontdesk',
    field: 'Backend engineering',
    outcome: '50 requests, one booking',
    description:
      'I sent 50 simultaneous requests for one appointment to a local PostgreSQL database. One request booked it. The other 49 received a conflict response.',
    stack: 'FastAPI · PostgreSQL · Docker',
    slug: 'frontdesk',
    demo: 'https://mekala27-45.github.io/frontdesk/evidence/',
    action: 'Inspect the test',
    evidence: 'RESULTS.md',
  },
  {
    name: 'Northstar',
    field: 'Data & analytics',
    outcome: '99,433 orders, one dashboard',
    description:
      'I built a warehouse for Olist orders. The dashboard flags incomplete weeks so an analyst can tell a reporting delay from a drop in sales.',
    stack: 'SQL · dbt · DuckDB',
    slug: 'northstar',
    demo: 'https://mekala27-45.github.io/northstar/',
    action: 'Open dashboard',
    evidence: 'RESULTS.md',
  },
  {
    name: 'Hardcase',
    field: 'Machine learning',
    outcome: '300 held-out search queries',
    description:
      'I fine-tuned a scientific search model. The ranking score (nDCG@10) rose from 0.6451 to 0.6602 on the same test queries. The workbench lets you compare both models.',
    stack: 'PyTorch · Transformers · ONNX',
    slug: 'hardcase',
    demo: 'https://mekala27-45.github.io/hardcase/',
    action: 'Try search',
    evidence: 'README.md',
  },
  {
    name: 'Trajectory',
    field: 'AI evaluation',
    outcome: '29 passing runs with tool errors',
    description:
      'I tracked five coding models across 120 runs. Of the 70 runs that passed, 29 included an invalid tool call. Step-by-step replays show how the agents recovered or got stuck.',
    stack: 'Python · Docker · LiteLLM',
    slug: 'trajectory',
    demo: 'https://mekala27-45.github.io/trajectory/',
    action: 'Explore replays',
    evidence: 'MODEL-RESULTS.md',
  },
] as const

export const caseSources = {
  'promotions-ai': ['readout', 'RESULTS.md'],
  'clearance-ai': ['pricepoint', 'RESULTS.md'],
  'ml-platform': ['friction', 'RESULTS.md'],
  evaluation: ['trajectory', 'MODEL-RESULTS.md'],
} as const
