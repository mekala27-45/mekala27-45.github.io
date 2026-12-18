import type { Identity, NavItem } from './schema'

/** An unset CI variable arrives as an empty string, which `??` would not catch. */
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

export const SITE_URL = (
  configuredUrl && configuredUrl.length > 0 ? configuredUrl : 'https://mekala27-45.github.io'
).replace(/\/$/, '')

export const identity: Identity = {
  name: 'Ajay Mekala',
  monogram: 'AM',
  title: 'Software Engineer',
  subtitle: 'Backend systems, data analytics and machine learning',
  location: 'Teaneck, New Jersey',
  email: 'mekalaajayk@gmail.com',
  linkedin: 'linkedin.com/in/ajaymekala',
  linkedinUrl: 'https://www.linkedin.com/in/ajaymekala/',
  github: 'github.com/mekala27-45',
  githubUrl: 'https://github.com/mekala27-45',
  repoUrl: 'https://github.com/mekala27-45/mekala27-45.github.io',
  status: 'Open to opportunities in software, data and AI',
  resumePath: '/Ajay-Mekala-AI-ML-Engineer-Resume.pdf',
  resumeFileName: 'Ajay-Mekala-Resume.pdf',
}

export const seo = {
  title: 'Ajay Mekala | Software, Data & AI',
  description:
    'Explore Ajay Mekala’s software, analytics and machine learning work through working demos, reproducible tests and contributions to XGBoost, Apache Iceberg and Feast.',
} as const

export const statusChip = {
  primary: 'Open to opportunities',
  secondary: ['New Jersey, USA'],
} as const

export const hero = {
  roleLine: 'Software Engineering',
  roleDetail: 'Data & Analytics · Machine Learning',
  paragraph:
    'I build backend services, data pipelines and machine learning tools. At Walmart and Tech Mahindra, I worked on pricing and document search. Here you can try my projects and inspect the tests behind them.',
  primaryCta: { label: 'Explore projects', href: '#systems' },
  secondaryCta: { label: 'Download resume' },
} as const

export const navItems: NavItem[] = [
  { id: 'profile', label: 'Profile', href: '#profile' },
  { id: 'systems', label: 'Projects', href: '#systems' },
  { id: 'evaluation', label: 'Lab', href: '#evaluation' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'capabilities', label: 'Skills', href: '#capabilities' },
  { id: 'writing', label: 'Writing', href: '#writing' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const mergedSearch =
  'https://github.com/search?q=is%3Apr+is%3Amerged+author%3Amekala27-45+is%3Apublic+-user%3Amekala27-45&type=pullrequests'

export const contributions = [
  {
    project: 'Google MCP Toolbox',
    pr: 'googleapis/mcp-toolbox-sdk-python/pull/847',
    fix: 'Let the Python client retry a failed handshake. Concurrent callers share a single retry.',
  },
  {
    project: 'XGBoost',
    pr: 'dmlc/xgboost/pull/12952',
    fix: 'Preserved the training objective a user chose when fitting a distributed classifier with Dask.',
  },
  {
    project: 'Feast',
    pr: 'feast-dev/feast/pull/7288',
    fix: 'Fixed a monitoring calculation that reported 45% missing data when one feature was 90% empty in a test.',
  },
  {
    project: 'Uber CausalML',
    pr: 'uber/causalml/pull/1104',
    fix: 'Corrected confidence intervals for two uplift metrics. In simulations, coverage for 95% intervals rose from 61% to 94%.',
  },
] as const

export const contact = {
  headline: 'Get in touch',
  want: 'I’m open to roles in software engineering, data, analytics and machine learning. If you have a team or project in mind, I’d be glad to hear about it.',
} as const

export const footer = {
  builtWith: 'Built with Next.js, TypeScript and WebGL',
} as const
