import type { Capability, CapabilityGroup } from './schema'

const byGroup: Record<CapabilityGroup, readonly string[]> = {
  'Networking and Verification': [
    'Linux diagnostics',
    'Python test automation',
    'Layer 2–4 protocols',
    'TCP and UDP',
    'Packet replay',
    'Verification plans',
    'Functional and code coverage',
    'Assertion-based testing',
    'Failure analysis',
    'Reset and recovery testing',
    'Firmware validation',
  ],
  'NVIDIA BlueField Study': [
    'DPU and SmartNIC architecture',
    'SoC boot and firmware compatibility',
    'Host and Arm packet paths',
    'SR-IOV virtual functions',
    'Hardware offload counters',
    'MTU and VLAN troubleshooting',
  ],
  'Software Engineering': [
    'REST APIs',
    'FastAPI',
    'Node.js',
    'React',
    'Next.js',
    'Concurrency',
    'Automated testing',
  ],
  'Data Engineering': [
    'PySpark',
    'Delta Lake',
    'dbt',
    'Airflow',
    'Data quality checks',
    'Change data capture',
  ],
  Analytics: ['Tableau', 'Power BI', 'Excel', 'A/B testing', 'Forecasting', 'Metric design'],
  'Machine Learning': [
    'PyTorch',
    'scikit-learn',
    'XGBoost',
    'LightGBM',
    'Retrieval',
    'Transformers',
  ],
  'MLOps and Infrastructure': [
    'Docker',
    'Kubernetes',
    'Terraform',
    'GitHub Actions',
    'MLflow',
    'ONNX Runtime',
  ],
  'Cloud and Storage': ['Azure Databricks', 'Azure AI Search', 'PostgreSQL', 'DuckDB', 'Snowflake'],
  Evaluation: [
    'Benchmark design',
    'Regression tests',
    'Agent tracing',
    'Error analysis',
    'Rubric design',
  ],
  Languages: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'Rust'],
}

export const capabilityGroups = Object.keys(byGroup) as CapabilityGroup[]
export const capabilities: Capability[] = capabilityGroups.flatMap((group) =>
  byGroup[group].map((name) => ({ name, group })),
)
