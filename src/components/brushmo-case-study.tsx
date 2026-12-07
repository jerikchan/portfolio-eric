import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type Layer = { title: string; detail: string; items: string[] };
type Copy = {
  experience: string;
  name: string;
  period: string;
  descriptionLabel: string;
  responsibilitiesLabel: string;
  description: string;
  responsibilities: string[];
  kicker: string;
  architectureTitle: string;
  architectureIntro: string;
  layers: Layer[];
  flowTitle: string;
  flow: string[];
  operationsTitle: string;
  operations: string;
  files: string;
};

const copyByLocale: Record<Locale, Copy> = {
  'zh-CN': {
    experience: '项目经历',
    name: '项目名称',
    period: '项目时间',
    descriptionLabel: '项目描述',
    responsibilitiesLabel: '主要职责与成果',
    description: '一款口腔健康应用，包含用户移动端、Clinic 与 Admin Web 工作区，以及 AI 辅助的牙齿、食物、口腔产品和治疗报告分析。',
    responsibilities: [
      '参与建设 pnpm + Turborepo 全栈 monorepo，统一管理 Expo 移动端、Clinic/Admin Web、Hono 服务及共享业务包。',
      '通过共享 tRPC AppRouter 串联多端与服务端，使用 Better Auth 会话、受保护的 procedure 和 Zod 输入校验组织业务 API。',
      '实现多类图像分析和报告工作流：AI 包负责结构化分析与资料检索，数据包负责报告持久化，S3 包处理文件上传。',
    ],
    kicker: '医疗健康 · 多端应用',
    architectureTitle: '多端产品共享一套服务端契约',
    architectureIntro: '各客户端作为独立 app 发布，通过共享 AppRouter 调用 Hono 服务；API、认证、AI、数据访问和文件上传沉淀为 workspace packages。',
    layers: [
      { title: '产品应用', detail: '按运行环境拆分客户端与内容站点。', items: ['apps/mobile · Expo Router', 'apps/clinic · Vite / React', 'apps/admin · Vite / React', 'apps/docs · Next.js'] },
      { title: 'API 与身份', detail: '一个服务端入口承载 tRPC、聊天和 Better Auth 工作流。', items: ['apps/server-aws-lamda · Hono', 'packages/api · AppRouter', 'packages/auth · session context'] },
      { title: '共享业务能力', detail: '复用领域代码，客户端不直接承载数据库实现。', items: ['packages/ai · 图像分析 / RAG', 'packages/db · Drizzle / PostgreSQL', 'packages/s3-upload · S3 文件能力', 'packages/logger'] },
      { title: '外部运行依赖', detail: '部署、持久化和模型调用分别交给对应服务。', items: ['AWS Lambda · API Gateway', 'PostgreSQL · S3', 'OpenAI API'] },
    ],
    flowTitle: '以牙齿扫描为例',
    flow: [
      '移动端采集图片并调用 ai.analyzeTeethImage',
      'tRPC 校验输入与用户会话后进入 packages/ai',
      'AI 服务生成结构化分析，必要时检索 Brushmo 资料并保存报告',
      '客户端通过 userReport 查询和展示历史结果',
    ],
    operationsTitle: '开发与部署方式',
    operations: '根目录 pnpm workspace 和 Turborepo 负责依赖、任务编排与按应用启动。Lambda 服务提供 Hono Node 本地入口以及 esbuild 打包和部署脚本；移动端有 Expo/EAS 配置，Clinic/Admin 是独立 Vite 应用。',
    files: '代码索引：apps/mobile/app/ · apps/clinic/ · apps/admin/ · apps/server-aws-lamda/src/app.ts · packages/api/src/root.ts · packages/ai/src/ · packages/db/src/ · packages/s3-upload/src/',
  },
  en: {
    experience: 'PROJECT EXPERIENCE',
    name: 'Project',
    period: 'Period',
    descriptionLabel: 'Description',
    responsibilitiesLabel: 'Responsibilities and outcomes',
    description: 'An oral-health product with a consumer mobile app, Clinic and Admin web workspaces, and AI-assisted analysis of teeth, food, oral-care products, and treatment reports.',
    responsibilities: [
      'Contributed to a pnpm and Turborepo full-stack monorepo spanning the Expo app, Clinic/Admin web apps, Hono service, and shared business packages.',
      'Connected clients to the backend through a shared tRPC AppRouter, organizing APIs around Better Auth sessions, protected procedures, and Zod input validation.',
      'Implemented image-analysis and report workflows: the AI package handles structured analysis and retrieval, the data package persists reports, and the S3 package manages file uploads.',
    ],
    kicker: 'HEALTHCARE · MULTI-CLIENT PRODUCT',
    architectureTitle: 'Multiple clients, one shared server contract',
    architectureIntro: 'Each client is a separate app and calls the Hono service through a shared AppRouter. API, authentication, AI, data access, and file upload capabilities live in workspace packages.',
    layers: [
      { title: 'Product apps', detail: 'Clients and content are split by runtime. ', items: ['apps/mobile · Expo Router', 'apps/clinic · Vite / React', 'apps/admin · Vite / React', 'apps/docs · Next.js'] },
      { title: 'API and identity', detail: 'One server entry hosts tRPC, chat, and authentication workflows.', items: ['apps/server-aws-lamda · Hono', 'packages/api · AppRouter', 'packages/auth · session context'] },
      { title: 'Shared capabilities', detail: 'Business logic is reused without putting database implementation in clients.', items: ['packages/ai · image analysis / RAG', 'packages/db · Drizzle / PostgreSQL', 'packages/s3-upload · S3 file support', 'packages/logger'] },
      { title: 'External runtime services', detail: 'Deployment, persistence, and model calls use dedicated services.', items: ['AWS Lambda · API Gateway', 'PostgreSQL · S3', 'OpenAI API'] },
    ],
    flowTitle: 'Example: a teeth scan',
    flow: [
      'The mobile app captures an image and calls ai.analyzeTeethImage',
      'tRPC validates input and session before dispatching to packages/ai',
      'The AI service returns structured analysis, optionally retrieves Brushmo materials, and saves a report',
      'The client queries userReport to show the saved result and history',
    ],
    operationsTitle: 'Development and deployment',
    operations: 'The root pnpm workspace and Turborepo manage dependencies, task graphs, and app-specific development. The Lambda service has a local Hono Node entry plus esbuild packaging and deployment scripts; mobile has Expo/EAS configuration, while Clinic and Admin are separate Vite apps.',
    files: 'Code map: apps/mobile/app/ · apps/clinic/ · apps/admin/ · apps/server-aws-lamda/src/app.ts · packages/api/src/root.ts · packages/ai/src/ · packages/db/src/ · packages/s3-upload/src/',
  },
};

export function getBrushmoProjectExperience(locale: Locale) {
  const copy = copyByLocale[locale];
  return { description: copy.description, responsibilities: copy.responsibilities };
}

export default function BrushmoCaseStudy({ locale }: { locale: Locale }) {
  const copy = copyByLocale[locale];
  const project = getResumeProject(locale, 'brushmo');
  return <div className="not-prose space-y-10">
    <section aria-labelledby="brushmo-experience-heading" className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id="brushmo-experience-heading" className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{copy.experience}</p>
      <dl className="grid gap-4 sm:grid-cols-[140px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{copy.name}</dt><dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.period}</dt><dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.descriptionLabel}</dt><dd className="m-0 text-sm leading-relaxed text-muted-foreground">{copy.description}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.responsibilitiesLabel}</dt>
        <dd className="m-0"><ol className="m-0 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground">{copy.responsibilities.map(item => <li key={item}>{item}</li>)}</ol></dd>
      </dl>
    </section>

    <header className="max-w-3xl">
      <p className="mb-2 text-xs font-mono tracking-widest text-muted-foreground">{copy.kicker} <span className="px-2">/</span> {project.category}</p>
      <h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{copy.architectureTitle}</h2>
      <p className="mb-0 mt-2 text-sm leading-relaxed text-muted-foreground">{copy.architectureIntro}</p>
    </header>

    <section aria-label={copy.architectureTitle} className="grid gap-3 md:grid-cols-2">
      {copy.layers.map((layer, index) => <article key={layer.title} className="rounded-xl border border-border bg-background p-4 sm:p-5">
        <div className="mb-3 flex items-start gap-3"><span className="font-mono text-xs text-muted-foreground">0{index + 1}</span><div><h3 className="m-0 text-sm font-semibold text-foreground">{layer.title}</h3><p className="mb-0 mt-1 text-xs leading-relaxed text-muted-foreground">{layer.detail}</p></div></div>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{layer.items.map(item => <li key={item} className="rounded-md bg-surface px-2.5 py-1.5 font-mono text-[10px] text-muted-foreground">{item}</li>)}</ul>
      </article>)}
    </section>

    <section aria-labelledby="brushmo-flow-heading" className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <h2 id="brushmo-flow-heading" className="mb-4 mt-0 text-base font-semibold text-foreground">{copy.flowTitle}</h2>
      <ol className="m-0 grid list-none gap-2 p-0 md:grid-cols-4">{copy.flow.map((step, index) => <li key={step} className="rounded-xl border border-border bg-background p-3">
        <span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span><p className="mb-0 mt-2 text-xs leading-relaxed text-foreground">{step}</p>
      </li>)}</ol>
    </section>

    <aside className="rounded-xl border border-border bg-surface p-4 sm:p-5">
      <h2 className="mb-2 mt-0 text-sm font-semibold text-foreground">{copy.operationsTitle}</h2>
      <p className="m-0 text-sm leading-relaxed text-muted-foreground">{copy.operations}</p>
      <p className="mb-0 mt-3 border-t border-border pt-3 font-mono text-[10px] leading-relaxed text-muted-foreground">{copy.files}</p>
    </aside>
  </div>;
}
