import type { Education, Role } from './schema'

export const roles: Role[] = [
  {
    id: 'walmart',
    title: 'AI/ML Engineer',
    company: 'Walmart',
    location: 'Remote',
    dates: 'November 2024 to November 2026',
    bullets: [
      'Built data pipelines in PySpark and Delta Lake to validate pricing inputs before they reached promotion and clearance models.',
      'Delivered promotion recommendations through the API merchandising teams already used.',
      'Tracked model versions with MLflow and automated deployment and rollback for pricing services.',
      'Standardized SQL queries and Tableau reports so analysts could reuse the same calculations when comparing pricing results across periods.',
    ],
    tech: ['Python', 'PySpark', 'Azure Databricks', 'Delta Lake', 'MLflow', 'Docker'],
  },
  {
    id: 'tech-mahindra',
    title: 'AI Engineer',
    company: 'Tech Mahindra',
    location: 'Hyderabad, India',
    dates: '2022 to 2024',
    bullets: [
      'Built a search service that helped technicians find troubleshooting instructions in wind turbine manuals.',
      'Combined keyword and vector search to rank passages from financial reporting standards for review.',
      'Developed Python APIs with FastAPI and deployed containerized services on Azure Kubernetes clusters.',
      'Worked with reporting teams to trace discrepancies back to different definitions of the same metric and agree on a common calculation.',
    ],
    tech: ['Python', 'FastAPI', 'Azure AI Search', 'FAISS', 'Docker', 'Kubernetes'],
  },
]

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
  'Software engineer with four years of experience building APIs, data pipelines and machine learning systems for retail pricing and document search. My open source work includes fixes to XGBoost, Feast and the Google MCP Toolbox Python SDK.'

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
]
