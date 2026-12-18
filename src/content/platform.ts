import type { PlatformEdge, PlatformNode, PlatformStage } from './schema'

export const PLATFORM_VIEWBOX = { width: 1200, height: 520 } as const

export const platformStages: PlatformStage[] = [
  {
    index: 1,
    title: 'SOURCE DATA',
    caption:
      'Start with sales, inventory and promotions. Record when each feed arrived so a late update is distinguishable from a day with no sales.',
  },
  {
    index: 2,
    title: 'INPUT CHECKS',
    caption:
      'Check product IDs, quantities and duplicate records in PySpark. Keep rejected rows with the reason they failed.',
  },
  {
    index: 3,
    title: 'VERSIONED TABLES',
    caption:
      'Save a Delta Lake snapshot for each run. It gives an analyst a way to reproduce a recommendation after the source data changes.',
  },
  {
    index: 4,
    title: 'FEATURES',
    caption:
      'Compute recent demand and inventory using only information available at the time of the decision. Future sales must stay out of the inputs.',
  },
  {
    index: 5,
    title: 'TRAINING AND TESTING',
    caption:
      'Compare the candidate with a simple forecast on later weeks. Break errors down by product group to see who gains and who loses.',
  },
  {
    index: 6,
    title: 'RELEASE DECISION',
    caption:
      'Record the model, data version and test results together in MLflow. Keep the previous version available for rollback.',
  },
  {
    index: 7,
    title: 'SERVING AND MONITORING',
    caption:
      'Return the recommendation with its model version. Check latency and missing inputs immediately, then compare predictions with actual sales as they arrive.',
  },
]

const NODE_H = 72

export const platformNodes: PlatformNode[] = [
  {
    id: 'source',
    stage: 1,
    lines: ['SOURCE SYSTEMS'],
    x: 40,
    y: 64,
    w: 210,
    h: NODE_H,
    kind: 'stage',
  },
  {
    id: 'ingest',
    stage: 2,
    lines: ['PYSPARK INGEST', 'AND VALIDATION'],
    x: 310,
    y: 64,
    w: 300,
    h: NODE_H,
    kind: 'stage',
  },
  { id: 'delta', stage: 3, lines: ['DELTA LAKE'], x: 675, y: 64, w: 200, h: NODE_H, kind: 'stage' },
  {
    id: 'features',
    stage: 4,
    lines: ['FEATURE PIPELINES'],
    x: 660,
    y: 224,
    w: 230,
    h: NODE_H,
    kind: 'stage',
  },
  {
    id: 'training',
    stage: 5,
    lines: ['MODEL TRAINING'],
    x: 360,
    y: 224,
    w: 230,
    h: NODE_H,
    kind: 'stage',
  },
  {
    id: 'registry',
    stage: 6,
    lines: ['MLFLOW REGISTRY'],
    x: 40,
    y: 224,
    w: 300,
    h: NODE_H,
    kind: 'stage',
  },
  {
    id: 'inference',
    stage: 7,
    lines: ['DOCKERIZED INFERENCE', 'AND MONITORING'],
    x: 40,
    y: 384,
    w: 300,
    h: NODE_H,
    kind: 'stage',
  },
  {
    id: 'api',
    stage: 7,
    lines: ['MERCHANDISING API'],
    x: 400,
    y: 384,
    w: 250,
    h: NODE_H,
    kind: 'sink',
  },
]

export const platformEdges: PlatformEdge[] = [
  { id: 'e1', stage: 2, d: 'M250 100 H310', dashed: false },
  { id: 'e2', stage: 3, d: 'M610 100 H675', dashed: false },
  { id: 'e3', stage: 4, d: 'M775 136 V224', dashed: false },
  { id: 'e4', stage: 5, d: 'M660 260 H590', dashed: false },
  { id: 'e5', stage: 6, d: 'M360 260 H340', dashed: false },
  { id: 'e6', stage: 7, d: 'M190 296 V384', dashed: false },
  { id: 'e7', stage: 7, d: 'M340 420 H400', dashed: false },
  { id: 'feedback', stage: 7, d: 'M650 420 H1010 V330 H475 V296', dashed: true },
]

export const feedbackLabel = ['MONITORING AND', 'DRIFT DETECTION'] as const

export const platformTitle =
  'Illustrative pricing workflow from sales data through validation, training and release to a merchandising API'
