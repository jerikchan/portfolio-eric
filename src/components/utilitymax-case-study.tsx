import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type FlowNode = { title: string; detail: string; code?: string };
type Copy = {
  experience: string;
  name: string;
  period: string;
  descriptionLabel: string;
  responsibilitiesLabel: string;
  description: string;
  responsibilities: string[];
  kicker: string;
  intro: string;
  role: string;
  architectureTitle: string;
  architectureCaption: string;
  request: FlowNode;
  analyses: FlowNode[];
  response: FlowNode;
  profilePathTitle: string;
  profilePath: string;
  platformTitle: string;
  platform: string[];
  designTitle: string;
  designPoints: { title: string; text: string }[];
  runtimeTitle: string;
  runtime: string;
  filesTitle: string;
};

const copyByLocale: Record<Locale, Copy> = {
  'zh-CN': {
    experience: '项目经历',
    name: '项目名称',
    period: '项目时间',
    descriptionLabel: '项目描述',
    responsibilitiesLabel: '主要职责与成果',
    description: '面向个人用户的财务规划服务，根据收入、资产、支出、工作经历和退休假设，生成终身现金流、财务健康与社保分析报告。',
    responsibilities: [
      '负责 Hono 服务端的用户认证、用户档案和财务分析 API，使用 JWT、Zod 为身份和结构化财务输入建立请求边界。',
      '将终身收入消费模拟、财务健康分析和社保测算拆分为独立领域服务，并通过综合分析接口统一返回报告及年度数据轨迹。',
      '实现已保存档案到分析模型的装配流程，让已保存资料与直接提交的财务输入复用同一套分析服务。',
    ],
    kicker: '财务规划 · 服务端',
    intro: '效度家将用户的收入、资产、支出、工作经历及退休假设转化为可查看的财务规划结果。服务端围绕用户档案、分析计算和身份认证组织 API。',
    role: '我负责后端与部分全栈工作，重点在 API 结构、档案数据流和财务分析服务。',
    architectureTitle: '从用户资料到分析结果',
    architectureCaption: '请求入口集中处理通用中间件，财务路由校验输入后调用领域服务；用户档案分析则先把数据库记录归一化为同一份 UserInput。',
    request: { title: 'Hono API', detail: '认证、请求日志、Request ID、错误处理与限流等中间件后，进入用户与财务路由。', code: 'src/index.ts' },
    analyses: [
      { title: '终身现金流', detail: '计算生命周期内资源、消费、储蓄和净资产轨迹。', code: 'LifetimeIncomeConsumptionSimulation' },
      { title: '财务健康', detail: '根据统一财务输入生成健康状况报告。', code: 'FinancialHealthAnalysisSimulation' },
      { title: '社保分析', detail: '结合地区与工作经历生成社保及养老金分析。', code: 'SocialSecurityReportSimulation' },
    ],
    response: { title: '结构化报告', detail: '综合接口聚合三个领域报告，并附带终身模拟的分类明细和年度轨迹。', code: 'POST /api/financial/comprehensive' },
    profilePathTitle: '已保存档案的复用路径',
    profilePath: 'JWT 用户身份 → Drizzle 查询 user_profiles → UserInputAssemblerService 归一化字段 → 复用同一组分析服务',
    platformTitle: '代码中可见的运行组件',
    platform: ['Hono · Node.js', 'JWT · Zod', 'PostgreSQL · Drizzle ORM', 'Docker Compose 本地数据库'],
    designTitle: '实现中的关键边界',
    designPoints: [
      { title: '统一分析输入', text: '直接提交的数据经过 Zod 校验；持久化档案经过字段转换和必填检查。两条入口最终都交给 UserInput 和相同的计算服务。' },
      { title: '计算按领域拆分', text: '三类分析各自维护计算逻辑和报告结构，路由负责调用与结果组合，避免把算法细节堆进 HTTP handler。' },
      { title: '报告保留过程数据', text: '终身模拟同时返回资源、支出、消费、储蓄和净资产轨迹，客户端可以展示逐年变化，而不只展示单一结论。' },
    ],
    runtimeTitle: '运行与部署说明',
    runtime: '本地启动入口是 src/node-server.ts，docker-compose.yml 提供 PostgreSQL 与 Adminer。README 提到 Lambda、API Gateway 和 Aurora，但当前仓库未包含对应的 Lambda handler 或 Serverless 部署配置。',
    filesTitle: '关键模块：src/index.ts · src/routes/financial-analysis.ts · src/services/financial/ · src/services/user-input-assembler-service.ts · src/db/schema.ts',
  },
  en: {
    experience: 'PROJECT EXPERIENCE',
    name: 'Project',
    period: 'Period',
    descriptionLabel: 'Description',
    responsibilitiesLabel: 'Responsibilities and outcomes',
    description: 'A personal financial-planning service that turns income, assets, spending, work history, and retirement assumptions into lifetime cash-flow, financial-health, and social-security reports.',
    responsibilities: [
      'Owned backend APIs for authentication, user profiles, and financial analysis, using JWT and Zod to define identity and structured-input boundaries.',
      'Separated lifetime income and consumption simulation, financial-health analysis, and social-security calculations into domain services, then composed their reports and yearly data through a comprehensive endpoint.',
      'Built the saved-profile to analysis-input assembly path so persisted profiles and submitted financial data reuse the same analysis services.',
    ],
    kicker: 'FINANCIAL PLANNING · SERVER',
    intro: 'UtilityMax turns a user’s income, assets, spending, work history, and retirement assumptions into financial-planning results. Its server organizes APIs around profiles, analysis calculations, and authentication.',
    role: 'I worked across backend and parts of the full stack, focusing on API structure, profile data flow, and financial-analysis services.',
    architectureTitle: 'From user profile to analysis results',
    architectureCaption: 'Shared middleware handles cross-cutting request concerns. Financial routes validate input before calling domain services; saved profiles are normalized into the same UserInput model first.',
    request: { title: 'Hono API', detail: 'Authentication, request logging, request IDs, error handling, and rate limiting run before user and financial routes.', code: 'src/index.ts' },
    analyses: [
      { title: 'Lifetime cash flow', detail: 'Projects resources, consumption, savings, and net assets over the planning horizon.', code: 'LifetimeIncomeConsumptionSimulation' },
      { title: 'Financial health', detail: 'Produces a health report from the normalized financial input.', code: 'FinancialHealthAnalysisSimulation' },
      { title: 'Social security', detail: 'Uses region and work history for pension and social-security analysis.', code: 'SocialSecurityReportSimulation' },
    ],
    response: { title: 'Structured reports', detail: 'The comprehensive endpoint combines three domain reports with lifetime-simulation breakdowns and yearly trajectories.', code: 'POST /api/financial/comprehensive' },
    profilePathTitle: 'Saved-profile path',
    profilePath: 'JWT user identity → Drizzle query on user_profiles → UserInputAssemblerService normalization → same analysis services',
    platformTitle: 'Runtime components present in the repository',
    platform: ['Hono · Node.js', 'JWT · Zod', 'PostgreSQL · Drizzle ORM', 'Docker Compose for local database'],
    designTitle: 'Important implementation boundaries',
    designPoints: [
      { title: 'One analysis input model', text: 'Submitted data is validated with Zod; persisted profiles are converted and checked for required fields. Both paths reach UserInput and the same calculation services.' },
      { title: 'Calculations split by domain', text: 'Each analysis owns its calculation and report structure. Routes invoke the services and compose their results without absorbing the algorithms.' },
      { title: 'Keep intermediate trajectories', text: 'Lifetime simulation returns resource, spending, consumption, savings, and net-asset trajectories so clients can show year-by-year changes instead of a single conclusion.' },
    ],
    runtimeTitle: 'Runtime and deployment',
    runtime: 'The local server entry is src/node-server.ts, and docker-compose.yml provides PostgreSQL and Adminer. The README describes Lambda, API Gateway, and Aurora, but the current repository does not include the corresponding Lambda handler or Serverless deployment configuration.',
    filesTitle: 'Key modules: src/index.ts · src/routes/financial-analysis.ts · src/services/financial/ · src/services/user-input-assembler-service.ts · src/db/schema.ts',
  },
};

function FlowNode({ node, accent = false }: { node: FlowNode; accent?: boolean }) {
  return <div className={`min-w-0 rounded-xl border p-3 ${accent ? 'border-foreground/30 bg-surface' : 'border-border bg-background'}`}>
    <h3 className="m-0 text-xs font-semibold text-foreground">{node.title}</h3>
    <p className="mb-0 mt-1 text-xs leading-relaxed text-muted-foreground">{node.detail}</p>
    {node.code && <code className="mt-2 block break-all rounded bg-surface-raised px-2 py-1 font-mono text-[10px] text-muted-foreground">{node.code}</code>}
  </div>;
}

function ArchitectureDiagram({ copy }: { copy: Copy }) {
  return <figure aria-label={copy.architectureTitle} className="not-prose my-5 rounded-2xl border border-border bg-surface p-4 sm:p-5">
    <div className="mx-auto grid max-w-3xl gap-2">
      <FlowNode node={copy.request} />
      <span aria-hidden="true" className="text-center font-mono text-muted-foreground">↓</span>
      <div className="grid gap-2 sm:grid-cols-3">
        {copy.analyses.map(node => <FlowNode key={node.title} node={node} />)}
      </div>
      <span aria-hidden="true" className="text-center font-mono text-muted-foreground">↓</span>
      <FlowNode node={copy.response} accent />
    </div>
    <div className="mt-3 grid gap-3 border-t border-border pt-3 md:grid-cols-2">
      <div className="rounded-xl border border-border bg-background p-3"><h3 className="m-0 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{copy.profilePathTitle}</h3><p className="mb-0 mt-2 text-xs leading-relaxed text-foreground">{copy.profilePath}</p></div>
      <div className="rounded-xl border border-border bg-background p-3"><h3 className="m-0 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{copy.platformTitle}</h3><ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">{copy.platform.map(item => <li key={item} className="rounded-full bg-surface-raised px-2.5 py-1 text-[10px] text-muted-foreground">{item}</li>)}</ul></div>
    </div>
    <figcaption className="mb-0 mt-4 text-sm leading-relaxed text-muted-foreground">{copy.architectureCaption}</figcaption>
  </figure>;
}

export function getUtilityMaxProjectExperience(locale: Locale) {
  const copy = copyByLocale[locale];
  return { description: copy.description, responsibilities: copy.responsibilities };
}

export default function UtilityMaxCaseStudy({ locale }: { locale: Locale }) {
  const copy = copyByLocale[locale];
  const project = getResumeProject(locale, 'utilitymax');
  return <div className="not-prose space-y-10">
    <section aria-labelledby="utilitymax-experience-heading" className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id="utilitymax-experience-heading" className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{copy.experience}</p>
      <dl className="grid gap-4 sm:grid-cols-[140px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{copy.name}</dt><dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.period}</dt><dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.descriptionLabel}</dt><dd className="m-0 text-sm leading-relaxed text-muted-foreground">{copy.description}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.responsibilitiesLabel}</dt>
        <dd className="m-0"><ol className="m-0 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground">{copy.responsibilities.map(item => <li key={item}>{item}</li>)}</ol></dd>
      </dl>
    </section>

    <header className="max-w-3xl space-y-3">
      <p className="m-0 text-xs font-mono tracking-widest text-muted-foreground">{copy.kicker} <span className="px-2">/</span> {project.category}</p>
      <p className="m-0 text-base leading-relaxed text-foreground">{copy.intro}</p>
      <p className="m-0 text-sm leading-relaxed text-muted-foreground">{copy.role}</p>
    </header>

    <section aria-labelledby="utilitymax-architecture-heading">
      <h2 id="utilitymax-architecture-heading" className="m-0 text-xl font-semibold tracking-tight text-foreground">{copy.architectureTitle}</h2>
      <ArchitectureDiagram copy={copy} />
    </section>

    <section aria-labelledby="utilitymax-design-heading" className="space-y-4">
      <h2 id="utilitymax-design-heading" className="m-0 text-xl font-semibold tracking-tight text-foreground">{copy.designTitle}</h2>
      <div className="grid gap-3 md:grid-cols-3">{copy.designPoints.map((point, index) => <article key={point.title} className="rounded-xl border border-border bg-background p-4">
        <span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span><h3 className="mb-2 mt-2 text-sm font-semibold text-foreground">{point.title}</h3><p className="m-0 text-xs leading-relaxed text-muted-foreground">{point.text}</p>
      </article>)}</div>
    </section>

    <aside className="rounded-xl border border-border bg-surface p-4 sm:p-5">
      <h2 className="mb-2 mt-0 text-sm font-semibold text-foreground">{copy.runtimeTitle}</h2>
      <p className="m-0 text-sm leading-relaxed text-muted-foreground">{copy.runtime}</p>
      <p className="mb-0 mt-3 border-t border-border pt-3 font-mono text-[10px] leading-relaxed text-muted-foreground">{copy.filesTitle}</p>
    </aside>
  </div>;
}
