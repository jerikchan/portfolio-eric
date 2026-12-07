import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type Module = { title: string; detail: string; code: string };
type Copy = {
  experience: string; name: string; period: string; descriptionLabel: string; responsibilitiesLabel: string;
  description: string; responsibilities: string[]; intro: string; architecture: string; architectureLead: string;
  clients: Module[]; shared: Module[]; backend: Module[]; data: Module[]; directoryTitle: string;
  directory: string; lifecycleTitle: string; lifecycleLead: string; lifecycle: Module[];
  engineeringTitle: string; engineering: Module[]; deliveryTitle: string; deliveryLead: string;
  delivery: Module[]; caveat: string; closingTitle: string; closing: string;
};

const copy: Record<Locale, Copy> = {
  'zh-CN': {
    experience: '项目经历', name: '项目名称', period: '项目时间', descriptionLabel: '项目描述', responsibilitiesLabel: '主要职责与成果',
    description: '面向创作者交易的平台，将创作者资料和发布内容连接到发现、沟通、下单、支付与卖家结算。',
    responsibilities: [
      '参与 Yepi 多端产品及服务端的工程建设，围绕创作者入驻、内容/商品发布、发现推荐、站内沟通和订单支付完善核心业务链路。',
      '基于 pnpm workspace 与 Turborepo 组织移动端、管理端、服务端和共享 packages，复用 API 类型、校验 schema、认证与数据访问能力。',
      '建设订单支付状态处理和支付回调链路，覆盖订单金额校验、Webhook 签名验证、事件幂等记录及支付/退款状态更新。',
      '配合 AWS CDK、Amplify 和 Expo EAS 配置服务端、Web 应用和移动端的构建发布流程。',
    ],
    intro: '耶皮集集将创作者内容、商品和服务连接到交易流程。理解这个项目，关键是沿着一笔交易看清多端入口如何共享业务契约，以及支付事件如何回到订单状态。',
    architecture: '整体架构：多端应用共享一套领域 API',
    architectureLead: 'pnpm workspace 管理 apps、packages、tooling 与 infra；Turborepo 编排任务。客户端各自承担交互，类型化 API 和领域包集中复用，服务端可通过 Node 进程或 Lambda 入口运行。',
    clients: [
      { title: '移动端', detail: 'Expo Router / React Native，承载发现、内容、商品、聊天、个人主页和订单等用户流程。', code: 'apps/mobile' },
      { title: '运营后台', detail: 'Next.js 管理界面，提供用户、卖家、订单、支付事件、退款和结算等运营入口。', code: 'apps/admin-dashboard' },
      { title: 'Website App', detail: '独立的 Next.js 应用入口；当前仓库中的实现较轻，不将其描述为完整 Web 商城。', code: 'apps/website-app' },
    ],
    shared: [
      { title: '类型化 API', detail: '组合业务 router 并导出 AppRouter 类型；客户端用同一类型生成 tRPC 调用能力。', code: 'packages/api · apps/mobile/utils/api.tsx' },
      { title: '领域基础包', detail: '认证、输入 schema、环境变量、数据库 schema 和共享 UI 等跨应用能力集中管理。', code: 'packages/auth · validators · db · ui · env' },
    ],
    backend: [
      { title: 'Hono 应用', detail: '集中挂载 tRPC、Better Auth、健康检查和支付 Webhook 路由。', code: 'packages/server-app' },
      { title: '运行入口', detail: 'Node HTTP 入口用于常规服务运行；Lambda handler 供 CDK 打包部署。', code: 'apps/server/src/index.ts · lambda.ts' },
    ],
    data: [
      { title: 'PostgreSQL', detail: 'Drizzle schema 按 profile、content、order、payment、seller、settlement 等领域拆分。', code: 'packages/db/src/schema' },
      { title: '读写连接', detail: '写连接和可选只读连接分开创建；未配置只读地址时回退到主库。', code: 'POSTGRES_URL · POSTGRES_READ_URL' },
    ],
    directoryTitle: '代码目录：从产品入口到共享能力',
    directory: `yepi/
├── apps/
│   ├── mobile/                 # Expo 用户端与业务流程
│   ├── admin-dashboard/        # Next.js 运营后台
│   ├── website-app/            # 独立 Next.js Web 应用
│   └── server/                 # Node 与 AWS Lambda 运行入口
├── packages/
│   ├── api/                    # tRPC router 与业务过程
│   ├── server-app/             # Hono 路由、认证上下文、Webhook
│   ├── auth/ validators/ env/  # 认证、校验和运行配置
│   └── db/                     # Drizzle schema、连接与查询
├── infra/cdk/                  # AWS Lambda 基础设施定义
├── tooling/                    # lint、TypeScript、构建等共享配置
├── pnpm-workspace.yaml
└── turbo.json                  # monorepo 任务关系`,
    lifecycleTitle: '一笔交易如何穿过系统',
    lifecycleLead: '平台的核心不是孤立的页面，而是创作者身份、可发现内容、订单付款和卖家履约之间的状态流转。下面按代码中的职责划分这条路径。',
    lifecycle: [
      { title: '1 · 创作者入驻', detail: '创作者提交店铺资料与技能信息；后台审核通过后授予 seller 角色，并将行业/技能同步到可查询的 profile tags。', code: 'packages/api/src/router/seller.ts' },
      { title: '2 · 发布与发现', detail: '内容、商品、分类和创作者资料分别建模；首页与发现路由面向公开客户端查询，用户行为可关联内容互动。', code: 'packages/api/src/router/content.ts · product.ts · discovery.ts' },
      { title: '3 · 创建和支付订单', detail: '订单与订单项进入持久化层；下单规则包含卖家边界和金额计算，发起支付时创建 payment 记录并推进订单状态。', code: 'packages/api/src/router/order.ts' },
      { title: '4 · 接收支付事件', detail: '服务端对原始请求体校验签名，规范化支付方事件，并用 provider + eventId 记录处理结果；支付成功前再次核对金额与订单总额。', code: 'packages/server-app · /api/payments/webhook' },
      { title: '5 · 运营与结算', detail: '管理后台查看订单、退款和支付事件；卖家与管理员分别查看结算记录，管理员可标记付款完成。', code: 'apps/admin-dashboard · packages/api/src/router/settlement.ts' },
    ],
    engineeringTitle: '几个决定系统可靠性的工程边界',
    engineering: [
      { title: '多端契约集中定义', detail: 'API router 在 packages/api 汇总后导出 AppRouter；移动端以 createTRPCClient<AppRouter> 建立调用，输入校验则与业务过程靠近。这样可以让类型变更跨工作区传播，减少手工维护接口定义的分叉。', code: 'packages/api/src/root.ts · apps/mobile/utils/api.tsx' },
      { title: '订单状态由服务端推进', detail: '客户端发起支付只负责启动流程。支付完成由服务端 Webhook 确认，签名校验、事件 ID 幂等记录和订单金额核对共同构成可信写入边界。支付方重试时，事件记录可避免重复处理。', code: 'packages/server-app/src/index.ts · packages/api/src/router/order.ts' },
      { title: '授权按角色和资源执行', detail: '通用 protectedProcedure 解决登录身份，卖家审核和管理员操作还需要角色或资源归属判断。卖家状态变更会同时影响角色授予和 profile 标签，避免审批状态与发现侧资料脱节。', code: 'packages/api/src/router/seller.ts · packages/api/src/trpc.ts' },
      { title: '读写路径允许独立扩展', detail: '数据库包提供主写连接和可选只读连接，查询可走 dbRead；连接池设置了最大连接数、连接超时、查询和语句超时，为后续引入读副本留出清晰边界。', code: 'packages/db/src/client.ts' },
    ],
    deliveryTitle: '本地开发、CI 与部署',
    deliveryLead: '仓库把开发、构建和云端发布拆成不同的责任面：Turborepo 组织任务，CI 把代码质量检查设为变更门槛，各运行时按自身发布工具交付。',
    delivery: [
      { title: '开发与构建', detail: 'Node 22、pnpm workspace 安装依赖；根脚本统一启动 mobile、admin、website-app，Turborepo 执行 build、typecheck、lint 和 format。', code: 'package.json · pnpm-workspace.yaml · turbo.json' },
      { title: '服务端', detail: 'apps/server 提供 Node 和 Lambda 两个入口；infra/cdk 使用 NodejsFunction 以 monorepo lockfile 打包 Lambda，并通过环境配置部署。', code: 'apps/server · infra/cdk/lib/cdk-stack.ts' },
      { title: 'Web 应用', detail: 'Amplify 配置分别以 apps/website-app 和 apps/admin-dashboard 为 appRoot，从 monorepo 根安装依赖并运行对应构建任务。', code: 'amplify.yml' },
      { title: '移动端', detail: 'Expo EAS 配置管理 iOS build/submit 和应用版本递增。代码仓库定义了构建入口；实际发布仍需对应的 Apple/EAS 凭证与环境配置。', code: 'apps/mobile/eas.json · apps/mobile/package.json' },
    ],
    caveat: '代码可以确认 monorepo 工作区、CI 检查、Amplify Web 构建、CDK Lambda 定义和 EAS 移动端配置。仓库配置本身不能证明生产环境的监控告警、数据库备份、环境晋级与回滚策略已经完整落地。',
    closingTitle: '从目录结构还原产品工程',
    closing: '耶皮集集的工程主线，是用 monorepo 共享类型和领域能力，同时保留移动端、运营后台和服务端各自的交付边界；再围绕创作者、内容、订单和支付事件建立完整状态流。读代码时先从 apps 找入口，再到 packages/api 看业务契约、packages/server-app 看运行时边界，最后沿 packages/db 和 infra/cdk 追踪数据与部署，就能把多端产品如何协作还原出来。',
  },
  en: {
    experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', descriptionLabel: 'Description', responsibilitiesLabel: 'Responsibilities and outcomes',
    description: 'A creator marketplace connecting creator profiles and published offerings with discovery, messaging, orders, payments, and seller settlements.',
    responsibilities: [
      'Contributed to the multi-client product and backend, advancing core flows across creator onboarding, content and product publishing, discovery, messaging, orders, and payments.',
      'Organized mobile, admin, server, and shared packages in a pnpm workspace and Turborepo monorepo, reusing API types, validation schemas, authentication, and data access.',
      'Built order payment state handling and payment callbacks, including amount checks, webhook signature verification, idempotent event records, and payment/refund updates.',
      'Contributed to build and release workflows for server, web applications, and mobile through AWS CDK, Amplify, and Expo EAS configuration.',
    ],
    intro: 'Yepi connects creator content, products, and services to transactions. The most useful way to understand the system is to follow an order and see how multiple clients share business contracts and how payment events update order state.',
    architecture: 'System architecture: multiple clients, shared domain API',
    architectureLead: 'pnpm workspaces organize apps, packages, tooling, and infrastructure; Turborepo coordinates tasks. Clients own their interactions, shared packages centralize typed APIs and domain capabilities, and the server can run as a Node process or a Lambda handler.',
    clients: [
      { title: 'Mobile client', detail: 'Expo Router / React Native flows for discovery, content, products, chat, profiles, and orders.', code: 'apps/mobile' },
      { title: 'Operations dashboard', detail: 'A Next.js admin interface for users, sellers, orders, payment events, refunds, and settlements.', code: 'apps/admin-dashboard' },
      { title: 'Website App', detail: 'A separate Next.js application entry; the current implementation is light and is not described as a complete web marketplace.', code: 'apps/website-app' },
    ],
    shared: [
      { title: 'Typed API', detail: 'Business routers are composed and exported as AppRouter; clients consume the same type through tRPC.', code: 'packages/api · apps/mobile/utils/api.tsx' },
      { title: 'Shared domain packages', detail: 'Authentication, input schemas, environment configuration, database schemas, and shared UI are maintained across apps.', code: 'packages/auth · validators · db · ui · env' },
    ],
    backend: [
      { title: 'Hono application', detail: 'Mounts tRPC, Better Auth, health checks, and payment webhook routes.', code: 'packages/server-app' },
      { title: 'Runtime entries', detail: 'The Node HTTP entry supports a regular server process; the Lambda handler is packaged for CDK deployment.', code: 'apps/server/src/index.ts · lambda.ts' },
    ],
    data: [
      { title: 'PostgreSQL', detail: 'Drizzle schemas are split by profile, content, order, payment, seller, settlement, and other domains.', code: 'packages/db/src/schema' },
      { title: 'Read/write connections', detail: 'Write and optional read-only pools are created separately; reads fall back to the primary when no read URL is configured.', code: 'POSTGRES_URL · POSTGRES_READ_URL' },
    ],
    directoryTitle: 'Repository map: product entry points and shared capabilities',
    directory: `yepi/
├── apps/
│   ├── mobile/                 # Expo user client and flows
│   ├── admin-dashboard/        # Next.js operations dashboard
│   ├── website-app/            # Separate Next.js web app
│   └── server/                 # Node and AWS Lambda entries
├── packages/
│   ├── api/                    # tRPC routers and procedures
│   ├── server-app/             # Hono routes, auth context, webhooks
│   ├── auth/ validators/ env/  # Auth, validation, runtime config
│   └── db/                     # Drizzle schemas and connections
├── infra/cdk/                  # AWS Lambda infrastructure
├── tooling/                    # Shared lint, TS, and build config
├── pnpm-workspace.yaml
└── turbo.json                  # Monorepo task graph`,
    lifecycleTitle: 'How an order moves through the system',
    lifecycleLead: 'The product is a flow across creator identity, discoverable content, payment, and seller fulfilment rather than a set of isolated screens. This sequence follows the responsibilities visible in the code.',
    lifecycle: [
      { title: '1 · Creator onboarding', detail: 'Creators submit shop and skill details. Admin approval grants the seller role and projects industry/skills into queryable profile tags.', code: 'packages/api/src/router/seller.ts' },
      { title: '2 · Publishing and discovery', detail: 'Content, products, categories, and creator profiles have separate models; home and discovery routers serve public client queries and related interactions.', code: 'packages/api/src/router/content.ts · product.ts · discovery.ts' },
      { title: '3 · Create and pay for an order', detail: 'Orders and line items are persisted with seller and amount rules; starting payment creates a payment record and advances order state.', code: 'packages/api/src/router/order.ts' },
      { title: '4 · Process payment events', detail: 'The server verifies the signature against the raw body, normalizes provider events, and records provider + eventId for idempotency; payment success also checks the amount against the order total.', code: 'packages/server-app · /api/payments/webhook' },
      { title: '5 · Operations and settlements', detail: 'The admin dashboard exposes orders, refunds, and payment events; sellers and admins can inspect settlements, and admins can mark them paid.', code: 'apps/admin-dashboard · packages/api/src/router/settlement.ts' },
    ],
    engineeringTitle: 'Engineering boundaries that protect reliability',
    engineering: [
      { title: 'Define the contract once for multiple clients', detail: 'Routers are composed in packages/api and exported as AppRouter; the mobile client uses createTRPCClient<AppRouter>, while input schemas stay close to procedures. Type changes can propagate across workspaces without separately maintained interface definitions.', code: 'packages/api/src/root.ts · apps/mobile/utils/api.tsx' },
      { title: 'Let the server advance order state', detail: 'The client starts payment, but the server webhook confirms completion. Signature verification, idempotent event records, and order amount checks form the trusted write boundary and protect against provider retries.', code: 'packages/server-app/src/index.ts · packages/api/src/router/order.ts' },
      { title: 'Authorize by role and resource', detail: 'protectedProcedure establishes a signed-in identity; seller approval and admin operations also require role or resource checks. Approval updates both role grants and profile tags so seller status remains aligned with discovery data.', code: 'packages/api/src/router/seller.ts · packages/api/src/trpc.ts' },
      { title: 'Keep read and write paths extensible', detail: 'The database package exposes a primary write connection and an optional read-only connection; pools define connection, query, and statement timeouts, leaving a clear boundary for a future read replica.', code: 'packages/db/src/client.ts' },
    ],
    deliveryTitle: 'Local development, CI, and deployment',
    deliveryLead: 'Development, build, and cloud delivery have distinct responsibilities: Turborepo coordinates tasks, CI gates changes on code checks, and each runtime uses a suitable release tool.',
    delivery: [
      { title: 'Development and builds', detail: 'Node 22 and pnpm install the workspace; root scripts coordinate mobile, admin, and website apps, while Turborepo runs build, typecheck, lint, and format.', code: 'package.json · pnpm-workspace.yaml · turbo.json' },
      { title: 'Backend', detail: 'apps/server provides Node and Lambda entries. infra/cdk bundles the Lambda with the monorepo lockfile and deploys it with environment configuration.', code: 'apps/server · infra/cdk/lib/cdk-stack.ts' },
      { title: 'Web applications', detail: 'Amplify config sets apps/website-app and apps/admin-dashboard as separate app roots, installing from the monorepo root and running each build task.', code: 'amplify.yml' },
      { title: 'Mobile', detail: 'Expo EAS config covers iOS build/submit and remote version increments. The repository defines build entry points; release still depends on Apple/EAS credentials and environment setup.', code: 'apps/mobile/eas.json · apps/mobile/package.json' },
    ],
    caveat: 'The repository confirms the workspace, CI checks, Amplify web builds, CDK Lambda definition, and EAS mobile configuration. Configuration alone does not establish that production monitoring, database backups, environment promotion, and rollback procedures are fully in place.',
    closingTitle: 'Reconstructing the product from its code layout',
    closing: 'Yepi uses a monorepo to share types and domain capabilities while keeping mobile, operations, and server delivery boundaries distinct. Its central product flow links creators, content, orders, and payment events. Start with app entry points, inspect business contracts in packages/api and runtime boundaries in packages/server-app, then follow persistence and deployment through packages/db and infra/cdk to understand how the product works end to end.',
  },
};

function Card({ item, accent = false }: { item: Module; accent?: boolean }) {
  return <article className={`min-w-0 rounded-xl border p-4 ${accent ? 'border-foreground/25 bg-surface' : 'border-border bg-background'}`}>
    <h3 className="m-0 text-sm font-semibold text-foreground">{item.title}</h3>
    <p className="mb-0 mt-2 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
    <code className="mt-3 block break-words rounded bg-surface-raised px-2 py-1 font-mono text-[10px] text-muted-foreground">{item.code}</code>
  </article>;
}

export function getYepiProjectExperience(locale: Locale) {
  const text = copy[locale];
  return { description: text.description, responsibilities: text.responsibilities };
}

export default function YepiCaseStudy({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const project = getResumeProject(locale, 'yepi');

  return <div className="not-prose space-y-10">
    <section aria-labelledby="yepi-experience-heading" className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id="yepi-experience-heading" className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{text.experience}</p>
      <dl className="grid gap-4 sm:grid-cols-[150px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{text.name}</dt><dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.period}</dt><dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.descriptionLabel}</dt><dd className="m-0 text-sm leading-relaxed text-muted-foreground">{text.description}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.responsibilitiesLabel}</dt>
        <dd className="m-0"><ol className="m-0 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">{text.responsibilities.map(item => <li key={item}>{item}</li>)}</ol></dd>
      </dl>
    </section>

    <p className="m-0 max-w-3xl text-sm leading-relaxed text-muted-foreground">{text.intro}</p>

    <section aria-labelledby="yepi-architecture-heading" className="space-y-4">
      <div><h2 id="yepi-architecture-heading" className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.architecture}</h2><p className="mb-0 mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{text.architectureLead}</p></div>
      <figure className="my-0 rounded-2xl border border-border bg-surface p-4 sm:p-5">
        <figcaption className="mb-3 font-mono text-[10px] tracking-widest text-muted-foreground">CLIENT APPLICATIONS</figcaption>
        <div className="grid gap-2 md:grid-cols-3">{text.clients.map(item => <Card key={item.title} item={item} />)}</div>
        <div aria-hidden="true" className="py-3 text-center font-mono text-muted-foreground">↓ shared typed API / auth / validation</div>
        <div className="grid gap-2 md:grid-cols-2">{text.shared.map(item => <Card key={item.title} item={item} accent />)}</div>
        <div aria-hidden="true" className="py-3 text-center font-mono text-muted-foreground">↓</div>
        <div className="grid gap-2 md:grid-cols-2">{text.backend.map(item => <Card key={item.title} item={item} />)}</div>
        <div aria-hidden="true" className="py-3 text-center font-mono text-muted-foreground">↓</div>
        <div className="grid gap-2 md:grid-cols-2">{text.data.map(item => <Card key={item.title} item={item} accent />)}</div>
      </figure>
    </section>

    <section className="space-y-3">
      <h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.directoryTitle}</h2>
      <pre className="m-0 overflow-x-auto rounded-2xl border border-border bg-surface p-4 text-[11px] leading-relaxed text-muted-foreground"><code>{text.directory}</code></pre>
    </section>

    <section className="space-y-4">
      <div><h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.lifecycleTitle}</h2><p className="mb-0 mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{text.lifecycleLead}</p></div>
      <div className="grid gap-3 md:grid-cols-2">{text.lifecycle.map((item, index) => <div key={item.title} className={index === text.lifecycle.length - 1 ? 'md:col-span-2' : ''}><Card item={item} accent={index === 3} /></div>)}</div>
    </section>

    <section className="space-y-4">
      <h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.engineeringTitle}</h2>
      <div className="grid gap-3 md:grid-cols-2">{text.engineering.map(item => <Card key={item.title} item={item} />)}</div>
    </section>

    <section className="space-y-4">
      <div><h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.deliveryTitle}</h2><p className="mb-0 mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{text.deliveryLead}</p></div>
      <div className="grid gap-3 md:grid-cols-2">{text.delivery.map(item => <Card key={item.title} item={item} accent />)}</div>
      <p className="m-0 rounded-xl border border-border bg-surface p-4 text-xs leading-relaxed text-muted-foreground">{text.caveat}</p>
    </section>

    <section className="border-t border-border pt-6">
      <h2 className="m-0 text-lg font-semibold tracking-tight text-foreground">{text.closingTitle}</h2>
      <p className="mb-0 mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{text.closing}</p>
    </section>
  </div>;
}
