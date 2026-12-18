import type { Education } from './schema'

export const employerLine = 'Previously worked at Walmart and Tech Mahindra.'

export const education: Education[] = [
  {
    degree: 'Master of Science in Data Science',
    school: 'Montclair State University',
    location: 'Montclair, NJ',
  },
  {
    degree: 'Bachelor of Technology in Artificial Intelligence and Data Science',
    school: 'KL University',
    location: 'Hyderabad, India',
  },
]

export const resumeSummary =
  'I build software that handles concurrent requests, data pipelines that catch missing records and tools that test how AI models behave. My projects include the code, tests and results behind each finding.'

export const resumeSkills = [
  {
    area: 'Software',
    tools: 'Python, TypeScript, Node.js, FastAPI, PostgreSQL, Docker, Kubernetes',
  },
  {
    area: 'Data and analytics',
    tools: 'SQL, PySpark, Databricks, Delta Lake, dbt, DuckDB, Tableau',
  },
  {
    area: 'Machine learning',
    tools: 'PyTorch, XGBoost, MLflow, Azure AI Search, model evaluation',
  },
]

export const resumeProjects = [
  {
    name: 'Frontdesk',
    url: 'https://github.com/mekala27-45/frontdesk/blob/main/RESULTS.md',
    description:
      'Used PostgreSQL transactions to prevent double bookings. In a local test, 50 simultaneous requests for the same slot produced one confirmation and 49 rejections.',
  },
  {
    name: 'Northstar',
    url: 'https://github.com/mekala27-45/northstar',
    description:
      'Built a dbt warehouse for 99,433 Olist orders. Weekly reports flag incomplete data so missing delivery records do not look like a drop in sales.',
  },
  {
    name: 'Trajectory',
    url: 'https://github.com/mekala27-45/trajectory/blob/main/MODEL-RESULTS.md',
    description:
      'Evaluated five coding models across 120 runs. Step-by-step traces revealed that 29 of 70 successful runs included at least one invalid tool call.',
  },
  {
    name: 'Friction',
    url: 'https://github.com/mekala27-45/friction/blob/main/RESULTS.md',
    description:
      'Built a risk data pipeline with synthetic card and login records. Verified that Spark and Databricks produced matching tables, even after replaying events out of order.',
  },
  {
    name: 'Hardcase',
    url: 'https://github.com/mekala27-45/hardcase',
    description:
      'Fine-tuned a model to rank scientific papers. On 300 held-out queries, ranking quality improved from 0.6451 to 0.6602 on the nDCG@10 metric.',
  },
  {
    name: 'Readout',
    url: 'https://github.com/mekala27-45/readout/blob/main/RESULTS.md',
    description:
      'Simulated 1,000 A/B tests with no real effect. After 14 daily checks, 20.2% of unadjusted tests had flagged a false positive, compared with 0.4% using sequential testing.',
  },
]

export const resumeContributions = [
  {
    name: 'XGBoost #12952',
    url: 'https://github.com/dmlc/xgboost/pull/12952',
    description: 'Fixed a Dask bug that silently changed the training objective for classifiers.',
  },
  {
    name: 'Feast #7288',
    url: 'https://github.com/feast-dev/feast/pull/7288',
    description:
      'Fixed a monitoring error that hid high rates of missing data in individual features.',
  },
  {
    name: 'Google MCP Toolbox #847',
    url: 'https://github.com/googleapis/mcp-toolbox-sdk-python/pull/847',
    description: 'Enabled the Python client to retry a failed connection handshake.',
  },
  {
    name: 'Uber CausalML #1104',
    url: 'https://github.com/uber/causalml/pull/1104',
    description: 'Corrected overly narrow confidence intervals for two uplift metrics.',
  },
]
