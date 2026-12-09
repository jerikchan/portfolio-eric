import type { Locale } from '@/resources/resume-projects';

export type CompetencyDimensionId =
  | 'frontend-react'
  | 'backend-data'
  | 'system-design'
  | 'cloud-devops'
  | 'leadership-communication'
  | 'english-practice';

export type InterviewTopicSlug =
  | 'react-rendering-state'
  | 'frontend-architecture-typescript'
  | 'api-idempotency-payments'
  | 'database-modeling-transactions'
  | 'fullstack-system-design'
  | 'aws-lambda-serverless'
  | 'cloudflare-edge-networking'
  | 'docker-cicd-observability'
  | 'self-intro-and-positioning'
  | 'behavioral-collaboration'
  | 'demonstrating-senior-value'
  | 'english-corrections-routine';

export type LocalizedText = Record<Locale, string>;

export interface InterviewTopicMeta {
  slug: InterviewTopicSlug;
  dimensionId: CompetencyDimensionId;
  title: LocalizedText;
  shortTitle: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface CompetencyDimension {
  id: CompetencyDimensionId;
  order: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  subtitle: LocalizedText;
}

export const competencyDimensions: CompetencyDimension[] = [
  {
    id: 'frontend-react',
    order: '01',
    title: {
      en: 'Frontend & React Engineering',
      'zh-CN': '前端架构与 React 工程',
    },
    shortTitle: {
      en: 'Frontend & React',
      'zh-CN': '前端与 React',
    },
    subtitle: {
      en: 'Rendering internals, state architecture, Next.js App Router, TypeScript safety, and UI reliability.',
      'zh-CN': 'React 渲染与状态机制、Next.js 架构边界、TypeScript 类型可靠性与前端工程化。',
    },
  },
  {
    id: 'backend-data',
    order: '02',
    title: {
      en: 'Backend, APIs & Data Modeling',
      'zh-CN': '后端服务、API 与数据建模',
    },
    shortTitle: {
      en: 'Backend & Data',
      'zh-CN': '后端与数据库',
    },
    subtitle: {
      en: 'Request lifecycle, payment idempotency, Node.js service reliability, PostgreSQL schema, indexes, and transactions.',
      'zh-CN': '请求生命周期、支付幂等性、Node.js 服务设计、PostgreSQL 建模、索引与事务一致性。',
    },
  },
  {
    id: 'system-design',
    order: '03',
    title: {
      en: 'System Design & Architecture',
      'zh-CN': '系统设计与架构权衡',
    },
    shortTitle: {
      en: 'System Design',
      'zh-CN': '系统设计',
    },
    subtitle: {
      en: 'End-to-end architecture trade-offs, caching layers, async workflows, AI streaming, and scalability.',
      'zh-CN': '端到端系统拆分、缓存与异步解耦、实时/AI 流式架构与工程权衡框架。',
    },
  },
  {
    id: 'cloud-devops',
    order: '04',
    title: {
      en: 'Cloud, DevOps & Infrastructure',
      'zh-CN': '云原生、DevOps 与基础设施',
    },
    shortTitle: {
      en: 'Cloud & DevOps',
      'zh-CN': '云原生与 DevOps',
    },
    subtitle: {
      en: 'AWS & Lambda serverless, Cloudflare edge networking, Docker containers, CI/CD pipelines, and production debugging.',
      'zh-CN': 'AWS 与 Lambda 无服务器架构、Cloudflare 边缘计算、Docker 容器化、CI/CD 与生产排障。',
    },
  },
  {
    id: 'leadership-communication',
    order: '05',
    title: {
      en: 'Leadership, Collaboration & Value',
      'zh-CN': '沟通协作、工程领导力与价值呈现',
    },
    shortTitle: {
      en: 'Communication & Leadership',
      'zh-CN': '沟通与领导力',
    },
    subtitle: {
      en: 'Self-introduction, STAR behavioral stories, cross-functional alignment, deadline negotiation, and project deep dives.',
      'zh-CN': '自我介绍、STAR 行为面、跨团队协作与分歧处理、排期谈判以及项目深度举证。',
    },
  },
  {
    id: 'english-practice',
    order: '06',
    title: {
      en: 'English Fluency & Practice Routine',
      'zh-CN': '英语表达与日常练习法',
    },
    shortTitle: {
      en: 'English & Routine',
      'zh-CN': '英语与练习法',
    },
    subtitle: {
      en: 'Spoken English corrections, high-frequency senior phrasing patterns, and daily 60–90s recall cards.',
      'zh-CN': '口语高频纠错、高级工程师常用句型，以及 60–90 秒关键词复述练习法。',
    },
  },
];

export const interviewTopics: InterviewTopicMeta[] = [
  // 01. Frontend & React Engineering
  {
    slug: 'react-rendering-state',
    dimensionId: 'frontend-react',
    title: {
      en: 'React Rendering, State & Performance',
      'zh-CN': 'React 渲染机制、状态与性能优化',
    },
    shortTitle: {
      en: 'React Rendering & State',
      'zh-CN': 'React 渲染与状态',
    },
    description: {
      en: 'Reconciliation, memoization trade-offs, Server vs Client Components, optimistic UI, and request loading states.',
      'zh-CN': '调和与重渲染原理、Memoization 权衡、RSC 与客户端边界、乐观更新及按钮 Loading 生命周期。',
    },
    tags: ['React 19', 'Next.js', 'Performance', 'State'],
  },
  {
    slug: 'frontend-architecture-typescript',
    dimensionId: 'frontend-react',
    title: {
      en: 'Frontend Architecture, TypeScript & Reliability',
      'zh-CN': '前端架构、TypeScript 与可靠性',
    },
    shortTitle: {
      en: 'Architecture & TypeScript',
      'zh-CN': '前端架构与 TS',
    },
    description: {
      en: 'Module boundaries, runtime boundary validation, error isolation, and Core Web Vitals optimization in large SaaS apps.',
      'zh-CN': '中大型 SaaS 模块边界拆分、运行时类型校验、错误隔离与核心性能指标治理。',
    },
    tags: ['TypeScript', 'Architecture', 'Validation', 'Web Vitals'],
  },

  // 02. Backend, APIs & Data Modeling
  {
    slug: 'api-idempotency-payments',
    dimensionId: 'backend-data',
    title: {
      en: 'API Design, Idempotency & Request Lifecycle',
      'zh-CN': 'API 设计、幂等性与请求生命周期',
    },
    shortTitle: {
      en: 'API & Idempotency',
      'zh-CN': 'API 与支付幂等',
    },
    description: {
      en: 'Why disabling a button is not enough: frontend loading states, backend idempotency keys, retries, and state consistency.',
      'zh-CN': '从按钮 Loading 到后端支付幂等键：重试、多标签页并发与金融级状态一致性设计。',
    },
    tags: ['REST/RPC', 'Idempotency', 'Node.js', 'Payments'],
  },
  {
    slug: 'database-modeling-transactions',
    dimensionId: 'backend-data',
    title: {
      en: 'PostgreSQL Modeling, Indexes & Transactions',
      'zh-CN': 'PostgreSQL 建模、索引与事务',
    },
    shortTitle: {
      en: 'PostgreSQL & Transactions',
      'zh-CN': '数据库与事务',
    },
    description: {
      en: 'Composite indexes, query plan debugging, N+1 elimination, isolation levels, optimistic locking, and safe schema migrations.',
      'zh-CN': '联合索引与执行计划排查、N+1 治理、事务隔离级别、乐观锁与零停机表结构变更。',
    },
    tags: ['PostgreSQL', 'SQL', 'Indexes', 'Transactions'],
  },

  // 03. System Design & Architecture
  {
    slug: 'fullstack-system-design',
    dimensionId: 'system-design',
    title: {
      en: 'Full-Stack System Design & Trade-offs',
      'zh-CN': '全栈系统设计与架构权衡',
    },
    shortTitle: {
      en: 'System Design Framework',
      'zh-CN': '系统设计框架',
    },
    description: {
      en: 'A repeatable senior approach to requirements, caching, async queues, real-time AI streaming, and failure-mode analysis.',
      'zh-CN': '高级全栈系统设计答题框架：需求收敛、缓存与消息队列、AI 流式推送及故障降级。',
    },
    tags: ['System Design', 'Caching', 'SSE/Streaming', 'Trade-offs'],
  },

  // 04. Cloud, DevOps & Infrastructure
  {
    slug: 'aws-lambda-serverless',
    dimensionId: 'cloud-devops',
    title: {
      en: 'AWS & Lambda Serverless Architecture',
      'zh-CN': 'AWS 与 Lambda 无服务器架构',
    },
    shortTitle: {
      en: 'AWS & Lambda',
      'zh-CN': 'AWS 与 Lambda',
    },
    description: {
      en: 'Lambda execution model, cold starts, RDS Proxy connection pooling, SQS partial batch failures, and IAM least privilege.',
      'zh-CN': 'Lambda 执行模型与冷启动优化、RDS Proxy 连接池、SQS 局部批次重试与 IAM 最小权限。',
    },
    tags: ['AWS', 'Lambda', 'SQS', 'Serverless'],
  },
  {
    slug: 'cloudflare-edge-networking',
    dimensionId: 'cloud-devops',
    title: {
      en: 'Cloudflare, Edge Computing & CDN',
      'zh-CN': 'Cloudflare、边缘计算与 CDN 缓存',
    },
    shortTitle: {
      en: 'Cloudflare & Edge',
      'zh-CN': 'Cloudflare 与边缘',
    },
    description: {
      en: 'Workers isolate model, edge vs origin trade-offs, Cache-Control & stale-while-revalidate, R2/KV, and WAF/rate limiting.',
      'zh-CN': 'Workers V8 Isolate 模型、边缘与源站权衡、HTTP 缓存策略、R2/KV 存储及边缘限流防护。',
    },
    tags: ['Cloudflare', 'Workers', 'CDN', 'Caching'],
  },
  {
    slug: 'docker-cicd-observability',
    dimensionId: 'cloud-devops',
    title: {
      en: 'Docker, CI/CD & Production Debugging',
      'zh-CN': 'Docker 容器化、CI/CD 与生产排障',
    },
    shortTitle: {
      en: 'Docker & CI/CD',
      'zh-CN': 'Docker 与 CI/CD',
    },
    description: {
      en: 'Multi-stage Node/Next.js Dockerfiles, layer caching, non-root hardening, GitHub Actions release pipelines, and observability.',
      'zh-CN': '多阶段 Docker 构建与镜像瘦身、非 root 安全加固、CI/CD 自动化发布与结构化日志观测。',
    },
    tags: ['Docker', 'CI/CD', 'Observability', 'DevOps'],
  },

  // 05. Leadership, Collaboration & Value
  {
    slug: 'self-intro-and-positioning',
    dimensionId: 'leadership-communication',
    title: {
      en: 'Self-Introduction & Senior Positioning',
      'zh-CN': '自我介绍与高级工程师定位',
    },
    shortTitle: {
      en: 'Self-Intro & Pitch',
      'zh-CN': '自我介绍与定位',
    },
    description: {
      en: '60–90 second spoken introduction, key phrasing, “Why should we hire you?”, and final senior positioning statement.',
      'zh-CN': '60–90 秒英文自我介绍、“为什么录用你”示范回答与高级全栈工程师核心定位。',
    },
    tags: ['Self-Intro', 'Positioning', 'Communication'],
  },
  {
    slug: 'behavioral-collaboration',
    dimensionId: 'leadership-communication',
    title: {
      en: 'Behavioral Stories, Collaboration & Trade-offs',
      'zh-CN': '行为面试：项目挑战、跨团队协作与分歧处理',
    },
    shortTitle: {
      en: 'Behavioral & STAR',
      'zh-CN': '行为面与沟通协作',
    },
    description: {
      en: 'STAR answers for challenging projects, cross-functional alignment, handling disagreements, and negotiating unrealistic deadlines.',
      'zh-CN': 'STAR 示范回答：复杂项目挑战、跨职能团队协作、技术/产品分歧沟通与不合理排期谈判。',
    },
    tags: ['STAR', 'Collaboration', 'Deadlines', 'Conflict'],
  },
  {
    slug: 'demonstrating-senior-value',
    dimensionId: 'leadership-communication',
    title: {
      en: 'Demonstrating Senior Value & Project Deep Dives',
      'zh-CN': '展示 Senior 价值、项目深挖与反问清单',
    },
    shortTitle: {
      en: 'Value & Project Deep Dive',
      'zh-CN': '价值呈现与项目深挖',
    },
    description: {
      en: 'Tailoring evidence for HR, EM, Tech Lead, and PM; 3–5 minute project deep-dive blueprint; and high-signal hiring manager questions.',
      'zh-CN': '面向 HR / EM / Tech Lead / PM 的价值表达、3–5 分钟项目深挖框架与高质量反问清单。',
    },
    tags: ['Project Deep Dive', 'Evidence', 'Hiring Manager'],
  },

  // 06. English Fluency & Practice Routine
  {
    slug: 'english-corrections-routine',
    dimensionId: 'english-practice',
    title: {
      en: 'English Corrections & Practice Routine',
      'zh-CN': '英语高频纠错、句型与日常练习法',
    },
    shortTitle: {
      en: 'English & Recall Cards',
      'zh-CN': '英语纠错与练习法',
    },
    description: {
      en: 'Personal spoken English corrections, senior grammar templates, 5-step practice loop, and keyword recall cards.',
      'zh-CN': '个人口语纠错清单、高频高级工程师句型、五步练习闭环与关键词复述记忆卡。',
    },
    tags: ['Spoken English', 'Grammar', 'Practice Routine'],
  },
];

export const interviewPracticeCopy = {
  en: {
    eyebrow: 'ERIC CHAN · INTERVIEW KNOWLEDGE BASE',
    title: 'Senior Full-Stack Interview Practice',
    subtitle:
      'Structured by an industry-standard Senior Full-Stack Engineer competency model — covering React & frontend architecture, backend & data, system design, cloud & DevOps, communication, and spoken English.',
    backToResume: 'Back to resume',
    overviewLabel: 'Competency Overview',
    menuTitle: 'Competency Map',
    mobileMenuButton: 'Topics',
    topicsCount: (n: number) => `${n} topics`,
    dimensionsCount: (n: number) => `${n} dimensions`,
    previousTopic: 'Previous',
    nextTopic: 'Next',
    allTopicsHint: 'Select any competency dimension or topic from the floating menu to read notes and code examples.',
    readTopic: 'Open topic',
    paginationAria: 'Topic pagination',
  },
  'zh-CN': {
    eyebrow: 'ERIC CHAN · 面试知识库',
    title: '高级全栈工程师面试资料库',
    subtitle:
      '按行业标准的高级全栈工程师能力模型划分维度——覆盖前端与 React、后端与数据建模、系统设计、云原生与 DevOps（AWS / Lambda / Cloudflare / Docker）、沟通协作及英语练习。',
    backToResume: '返回简历',
    overviewLabel: '能力模型总览',
    menuTitle: '能力维度目录',
    mobileMenuButton: '题目目录',
    topicsCount: (n: number) => `${n} 篇专题`,
    dimensionsCount: (n: number) => `${n} 大能力维度`,
    previousTopic: '上一篇',
    nextTopic: '下一篇',
    allTopicsHint: '从左侧悬浮目录按能力维度切换专题，或直接点击下方卡片进入独立子页面阅读。',
    readTopic: '进入专题',
    paginationAria: '专题翻页导航',
  },
} as const;

export function getDimensionById(id: CompetencyDimensionId): CompetencyDimension {
  const found = competencyDimensions.find((dimension) => dimension.id === id);
  if (!found) {
    throw new Error(`Unknown competency dimension: ${id}`);
  }
  return found;
}

export function getTopicMeta(slug: string): InterviewTopicMeta | undefined {
  return interviewTopics.find((topic) => topic.slug === slug);
}

export function getGroupedTopics() {
  return competencyDimensions.map((dimension) => ({
    dimension,
    topics: interviewTopics.filter((topic) => topic.dimensionId === dimension.id),
  }));
}

export function getAdjacentTopics(slug: string) {
  const index = interviewTopics.findIndex((topic) => topic.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? interviewTopics[index - 1] : null,
    next: index < interviewTopics.length - 1 ? interviewTopics[index + 1] : null,
  };
}
