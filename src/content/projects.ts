export const projects = [
  {
    name: 'Frontdesk',
    field: 'Backend engineering',
    outcome: '50 requests, one booking',
    description:
      'When 50 requests competed for one appointment in a local test, PostgreSQL recorded one booking. The other 49 requests received a conflict response.',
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
      'Fine-tuning improved the ranking score (nDCG@10) from 0.6451 to 0.6602 on the same scientific queries. Compare the training setup with the held-out evaluation.',
    stack: 'PyTorch · Transformers · ONNX',
    slug: 'hardcase',
    demo: 'https://mekala27-45.github.io/hardcase/',
    action: 'Open workbench',
    evidence: 'README.md',
  },
  {
    name: 'Trajectory',
    field: 'AI evaluation',
    outcome: '29 passing runs with tool errors',
    description:
      'Compare agents against a baseline, protect critical tasks and replay failures. In a separate study of five models, 29 of 70 passing runs contained invalid tool calls.',
    stack: 'Python · Docker · LiteLLM',
    slug: 'trajectory',
    demo: 'https://mekala27-45.github.io/trajectory/reliability/',
    action: 'Open release matrix',
    evidence: 'MODEL-RESULTS.md',
  },
] as const

export const caseSources = {
  'stream-recovery': ['stream-recovery', 'docs/dual-store/results.json'],
  rankshift: ['rankshift', 'sample.json'],
  frontdesk: ['frontdesk', 'RESULTS.md'],
  northstar: ['northstar', 'RESULTS.md'],
  hardcase: ['hardcase', 'RESULTS.md'],
  cityflow: ['cityflow', 'RESULTS.md'],
  'promotions-ai': ['readout', 'RESULTS.md'],
  'clearance-ai': ['pricepoint', 'RESULTS.md'],
  'ml-platform': ['friction', 'RESULTS.md'],
  evaluation: ['trajectory', 'MODEL-RESULTS.md'],
} as const
