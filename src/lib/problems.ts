/** Every tool name the portrait is written with. */
export const tools = [
  'python', 'postgresql', 'kubernetes', 'pandas', 'django', 'redis',
  'helm', 'duckdb', 'vue', 'celery', 'googlecloud', 'polars',
  'kafka', 'restapi',
] as const;
export type Tool = (typeof tools)[number];

export interface Problem {
  label: string;
  answer: string;
  /** Shown under the answer, in the colour the portrait uses. */
  toolsText: string;
  /** Lit up in the portrait. */
  tools: Tool[];
}

export const problems: Problem[] = [
  {
    label: 'Our spreadsheets',
    answer: 'I replace them with a web app your whole team can use at once, and import the files you already have.',
    toolsText: 'Python, Django and Vue',
    tools: ['python', 'django', 'vue'],
  },
  {
    label: 'A slow app',
    answer: "I find the slow queries and fix them at the source. I've done it on tables with billions of records.",
    toolsText: 'PostgreSQL, Redis and Celery',
    tools: ['postgresql', 'redis', 'celery'],
  },
  {
    label: 'Unused data',
    answer: 'I build pipelines that turn raw data into forecasts and reports people act on.',
    toolsText: 'Pandas, Polars and DuckDB',
    tools: ['pandas', 'polars', 'duckdb'],
  },
  {
    label: 'Scary releases',
    answer: 'I automate builds and deployments, so releasing on a Friday is just another Friday.',
    toolsText: 'Kubernetes, Helm and Google Cloud',
    tools: ['kubernetes', 'helm', 'googlecloud'],
  },
  {
    label: "Systems that don't talk",
    answer: 'I connect them through REST APIs and Kafka events, so nobody has to copy data between them by hand.',
    toolsText: 'REST APIs and Kafka',
    tools: ['restapi', 'kafka'],
  },
];
