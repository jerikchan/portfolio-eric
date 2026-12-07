import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type Step = { title: string; detail: string; code?: string };
type Chapter = {
  id: string;
  number: string;
  label: string;
  title: string;
  lead: string;
  paragraphs: string[];
  files: string[];
  snippets?: { title: string; code: string }[];
  takeaway: string;
};
type Copy = {
  projectExperienceLabel: string;
  projectNameLabel: string;
  projectPeriodLabel: string;
  projectDescriptionLabel: string;
  responsibilitiesLabel: string;
  projectDescription: string;
  responsibilities: string[];
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  stackLabel: string;
  problemKicker: string;
  problemTitle: string;
  problems: { title: string; text: string }[];
  architectureKicker: string;
  architectureTitle: string;
  architectureCaption: string;
  architectureLayers: { title: string; detail: string; items: string[] }[];
  directoryTitle: string;
  directoryCaption: string;
  directory: string;
  buildKicker: string;
  buildTitle: string;
  buildSteps: Step[];
  localSetupTitle: string;
  localSetupCommands: string;
  runtimeEnvVars: string[];
  chaptersKicker: string;
  chaptersTitle: string;
  chapters: Chapter[];
  domainDiagramTitle: string;
  importDiagramTitle: string;
  productMockupTitle: string;
  deploymentDiagramTitle: string;
  operationsTitle: string;
  operations: string[];
  reviewKicker: string;
  reviewTitle: string;
  reviewLead: string;
  reviewItems: { title: string; current: string; next: string }[];
  closingTitle: string;
  closing: string;
};

const copyByLocale: Record<Locale, Copy> = {
  'zh-CN': {
    projectExperienceLabel: '项目经历',
    projectNameLabel: '项目名称',
    projectPeriodLabel: '项目时间',
    projectDescriptionLabel: '项目描述',
    responsibilitiesLabel: '主要职责与成果',
    projectDescription: '面向餐厅的数字菜单 SaaS，支持将 PDF/CSV 菜单资料整理为品牌化、可分享的顾客菜单。运营人员可以维护菜品、分类和筛选标签，配置顾客端展示体验，并查看顾客互动数据。',
    responsibilities: [
      '建设 PDF/CSV 菜单导入链路：通过 S3 预签名请求直传文件，抽取文本并调用 GPT-4o-mini 生成结构化菜单；结合 Zod 校验、人工预览确认和 Prisma 事务完成数据写入。',
      '建设餐厅运营端与顾客公开菜单体验：以共享 Renderer 支持编辑器预览和公开页面，并实现主题配置、分类与标签筛选、菜品分享链接等能力。',
      '建设菜单互动数据与分析页：记录菜品详情打开、分类选择、分享和预订点击，支持按日期范围聚合并以图表展示。',
      '接入 Stripe 订阅支付：创建 Checkout Session，处理签名 Webhook 中的订阅生命周期事件，并同步本地订阅状态供产品流程判断。',
    ],
    heroKicker: '工程案例 · 餐饮 SaaS',
    heroTitle: '从一份菜单文件，到可运营的数字产品',
    heroLead: 'Munch 把餐厅已有的菜单资料转成可编辑、可发布、可追踪的数字菜单。本文从代码结构出发，沿着产品路径拆解应用分层、数据模型、AI 导入、前后端协作，以及部署配置和工程边界。',
    stackLabel: '核心技术',
    problemKicker: '01 / 产品约束',
    problemTitle: '先明确系统需要解决的三类问题',
    problems: [
      { title: '运营人员 · 建立菜单', text: '把现有 PDF/CSV 转成可编辑的数据，再维护菜品、价格、分类、标签和品牌样式。' },
      { title: '顾客 · 浏览与行动', text: '打开餐厅专属公开页，切换菜单、筛选菜品、查看详情，并分享或跳转预订。' },
      { title: '产品 · 持续运营', text: '记录菜单互动，提供日期范围分析，并将支付服务的订阅状态同步回应用。' },
    ],
    architectureKicker: '02 / 系统地图',
    architectureTitle: '一个 Next.js 应用，承载两类体验和服务端能力',
    architectureCaption: '当前仓库是单应用代码库：公开菜单、运营工作区和 API 由同一套 Next.js App Router 承载；S3、OpenAI、MySQL 和 Stripe 作为外部依赖协作。',
    architectureLayers: [
      { title: '产品入口', detail: '同一应用内的两条用户路径', items: ['顾客 · src/app/[publicUrl]', '运营 · src/app/app/editor/[restaurantId]'] },
      { title: '界面与请求', detail: '服务器页面负责入口和数据装配；客户端组件承载编辑、筛选和即时交互。', items: ['src/components', 'src/hooks/api · src/hooks/queries', 'src/components/menu-renderer'] },
      { title: '服务端模块', detail: 'Route Handlers 承接业务请求，AI、文件、支付和数据访问按模块组织。', items: ['src/app/api', 'src/lib/ai · src/lib/services', 'src/lib/stripe · src/lib/stats'] },
      { title: '存储与集成', detail: '关系数据留在 MySQL，文件交给 S3，结构化识别调用 OpenAI，账单状态由 Stripe 事件驱动。', items: ['Prisma · MySQL', 'Amazon S3 · OpenAI · Stripe', 'AWS Amplify build config'] },
    ],
    directoryTitle: '代码目录速览',
    directoryCaption: '按一次功能请求从入口向下查找，能从路由定位到 UI、业务模块和数据模型。',
    directory: `munch/\n├── src/\n│   ├── app/                         # 页面路由、布局、API Route Handlers\n│   │   ├── [publicUrl]/              # 顾客公开菜单\n│   │   ├── app/editor/[restaurantId]/ # 餐厅运营工作区\n│   │   └── api/                      # 餐厅、导入、统计、支付、Webhook\n│   ├── components/                  # 菜单、外观、分析和通用 UI\n│   │   ├── menu-renderer/            # 顾客页面与编辑预览共享渲染器\n│   │   ├── appearance/               # 菜单与主题编辑\n│   │   └── menu/                     # 文件导入和确认交互\n│   ├── hooks/                       # 客户端 API、查询与缓存\n│   └── lib/                         # AI、服务、Repository、Stripe、统计\n├── prisma/\n│   ├── schema.prisma                # 领域模型与关系\n│   └── migrations/                  # 数据库迁移\n├── .env.example                     # 本地配置样例\n├── amplify.yml                     # AWS Amplify 构建配置\n└── package.json                    # 单个 Next.js 应用依赖与脚本`,
    buildKicker: '03 / 从零搭建的顺序',
    buildTitle: '先建清楚边界，再沿业务链路逐步闭环',
    buildSteps: [
      { title: '1. 创建应用骨架', detail: 'Next.js App Router、全局 Providers、UI 基础组件和环境变量约定。', code: 'src/app · src/components/providers.tsx' },
      { title: '2. 定义领域与持久化', detail: '先建用户、餐厅、菜单、菜品和分类关系，再通过迁移演进数据库。', code: 'prisma/schema.prisma · prisma/migrations/' },
      { title: '3. 建立登录和运营边界', detail: '接入 Auth.js，在工作区和变更接口验证登录状态及餐厅归属。', code: 'src/auth.ts · src/app/app/editor/' },
      { title: '4. 做通菜单的编辑与发布', detail: '先支持手工维护与公开展示，再补文件导入、筛选、主题和分享。', code: 'src/components/appearance · src/components/menu-renderer/' },
      { title: '5. 接入外部服务并部署', detail: '增加 S3、OpenAI、Stripe 与分析数据；配置构建环境和云端部署。', code: 'src/lib · amplify.yml' },
    ],
    localSetupTitle: '本地启动命令与配置项',
    localSetupCommands: `pnpm install\ncp .env.example .env.local\n# 填好 MySQL、Auth、S3、OpenAI、Maps、Stripe 配置\npnpm prisma:generate\npnpm exec prisma migrate deploy\npnpm dev\n\n# 生产构建\npnpm run build`,
    runtimeEnvVars: ['DATABASE_URL', 'AUTH_SECRET', 'AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET', 'AUTH_RESEND_KEY / AUTH_SMTP_FROM', 'S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY', 'S3_REGION / S3_BUCKET_NAME', 'OPENAI_API_KEY', 'GOOGLE_MAPS_API_KEY', 'STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET', 'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY', 'BASE_URL'],
    chaptersKicker: '04 / 实现细节',
    chaptersTitle: '沿着关键链路理解设计取舍',
    domainDiagramTitle: '餐厅菜单的关系模型',
    importDiagramTitle: '菜单导入：从文件到事务提交',
    productMockupTitle: '运营工作区与顾客菜单的界面关系',
    deploymentDiagramTitle: '从提交代码到可访问的应用',
    chapters: [
      {
        id: 'domain-model', number: 'A', label: '数据与租户边界', title: '把菜单建模为关系，而不是一段 JSON',
        lead: '菜单要被编辑、过滤、分析和分享，数据模型就必须保留实体之间的关系。',
        paragraphs: [
          '核心归属链是 User → Restaurant → Menu → Dish。餐厅拥有公开地址、主题配置、分类和筛选组；Tag 隶属于 Filter。DishToCategory 和 DishToTag 连接菜品与分类/标签，让筛选和更新基于关系查询，而不是解析字符串。Feedback、Stat 和 Subscription 则服务于不同的生命周期。',
          'Prisma schema 通过外键关系、级联删除、publicUrl 唯一约束和菜品关联唯一约束表达数据规则。创建餐厅时，默认筛选组和标签在事务内一起初始化；导入菜单时，菜单、菜品和关联记录也在一个事务里提交。一个值得继续收紧的领域约束是 Dish.price 使用 Float：涉及货币时，通常应采用最小货币单位的整数或 Decimal，并明确币种和舍入策略。Repository 封装了常用查询，但页面与部分 Route Handler 仍有直接 Prisma 访问，因此授权和数据访问约定还没有完全集中。',
          '租户边界来自当前产品模型：一个登录用户管理自己的餐厅。编辑器 layout 和多数写入接口会检查 session 与餐厅归属；stats Route Handler 当前没有同等的 session/ownership 校验，也没有统一事件 schema。顾客事件写入与运营数据读取应分开定义访问策略：前者限制事件类型、目标和频率，后者验证餐厅归属。',
        ],
        files: ['prisma/schema.prisma', 'src/lib/prisma/repositories/restaurant.repository.ts', 'src/app/app/editor/[restaurantId]/layout.tsx'],
        snippets: [{
          title: '核心实体关系摘录（省略字段映射与时间戳）',
          code: `model Restaurant {\n  id         String @id @default(cuid())\n  userId     String\n  menus      Menu[]\n  categories Category[]\n  filters    Filter[]\n}\n\nmodel Menu {\n  id           String @id @default(cuid())\n  restaurantId String\n  dishes       Dish[]\n}\n\nmodel Dish {\n  id         String @id @default(cuid())\n  menuId     String\n  price      Float\n  categories DishToCategory[]\n  tags       DishToTag[]\n}`,
        }],
        takeaway: '关系模型解决查询和一致性问题；租户隔离必须落在服务端请求边界，不能由前端路由代替。',
      },
      {
        id: 'menu-ingestion', number: 'B', label: '核心工程链路', title: 'AI 负责提取候选数据，业务边界负责把关',
        lead: '文件导入的难点在于把不可控的原始文本和模型输出，安全地转成可编辑、可查询的业务记录。',
        paragraphs: [
          '客户端接受 PDF/CSV，限制单文件 10 MB。用户请求上传授权时，Route Handler 检查登录状态、文件类型和餐厅归属，然后签发短时有效的 S3 预签名 POST。浏览器直传文件，应用服务器不需要代理整段文件内容。',
          '解析接口根据文件类型选择解析器：CSV 使用 csv-parse 读取列和值；PDF 逐页抽取 PDF 文本层。随后 AI SDK 调用 GPT-4o-mini，以 Zod schema 约束菜单、菜品、价格、分类和标签等输出字段。schema 保证数据形状可解析，不能保证模型理解了菜单语义，也不能处理扫描图片中的文字；当前实现没有 OCR。',
          '解析结果先返回客户端预览，用户确认后才进入写入接口。确认接口再次检查餐厅归属，并通过 Prisma transaction 写入菜单、分类、筛选组、标签、菜品和关联关系。这一阶段把模型生成与正式业务状态隔开，避免单条解析结果直接落库。',
          '沿着这条链路继续检查，还能发现几处需要收紧的地方：prompt 允许省略菜品描述，但 schema 要求 description 必须是字符串；确认接口把请求 JSON 直接断言为 TypeScript 类型，没有在写入前再次做运行时校验；解析器会输出完整 prompt，telemetry 也记录输入和输出。下一步应先统一 prompt 与 schema 的要求，在持久化前重新校验请求，并明确菜单内容在日志和遥测中的留存规则；再为上传、解析和提交补上可恢复的阶段状态。',
        ],
        files: ['src/components/menu/upload-menu-dialog.tsx', 'src/app/api/restaurants/[restaurantId]/menu-upload/route.ts', 'src/lib/ai/file-parser/', 'src/lib/ai/menu-parser.ts', 'src/app/api/restaurants/[restaurantId]/menu-upload/confirm/route.ts'],
        snippets: [{
          title: '模型输出进入应用对象前的运行时校验',
          code: `const result = await generateObject({\n  model: openai('gpt-4o-mini'),\n  schema: menuSchema,\n  prompt,\n})\n\nconst menu = menuSchema.parse(result.object)\n// Preview first; persist only after explicit confirmation.`,
        }, {
          title: '多表写入使用事务作为原子边界',
          code: `const saved = await prisma.$transaction(async (tx) => {\n  return tx.menu.create({\n    data: {\n      name: parsed.menu.name,\n      restaurantId,\n      dishes: { create: buildDishWrites(parsed) },\n    },\n  })\n})`,
        }],
        takeaway: '可靠的 AI 功能由多层边界组成：授权、解析、结构校验、人工确认、服务端复验和原子写入。',
      },
      {
        id: 'client-server', number: 'C', label: '前后端协作', title: '客户端负责交互，服务端守住数据和权限边界',
        lead: 'Munch 的顾客端和运营端是同一个 Next.js 应用中的不同路由体验，前端与服务端通过 Route Handlers 和数据访问模块协作。',
        paragraphs: [
          '顾客请求 `/[publicUrl]` 时，服务端页面按公开 slug 查询餐厅及菜单关系、生成页面 metadata，再把数据交给 Renderer。运营人员进入 `/app/editor/[restaurantId]` 后，layout 使用 Auth.js 获取 session 并验证餐厅归属。两条路径共享应用、数据模型和发布产物。',
          '运营界面中的客户端组件通过 hooks 调用 `/api` 下的 Route Handlers；React Query 管理请求缓存与变更后的失效刷新。Route Handler 调用 Repository 或 Prisma，并串接 AI、S3、统计和支付模块。公开 Renderer 与编辑器预览复用同一组件，但预览模式会改变部分交互行为。',
          '这是当前代码里实际存在的单体边界，不是 monorepo，也没有单独部署的前端站点和后端服务。这样的组合减少了跨服务部署和接口版本协调；同时，业务规则分布在页面、Route Handler、Repository 和服务模块中，后续可以继续强化输入契约与授权封装。',
        ],
        files: ['src/app/[publicUrl]/page.tsx', 'src/app/app/editor/[restaurantId]/layout.tsx', 'src/components/appearance/preview.tsx', 'src/components/menu-renderer/index.tsx', 'src/hooks/queries/'],
        snippets: [{
          title: '公开页面的服务端数据装配（概念摘录）',
          code: `const restaurant = await restaurantRepository\n  .findByPublicUrl(params.publicUrl)\n\nif (!restaurant) return <RestaurantNotFound />\nreturn <Renderer restaurant={restaurant} />`,
        }, {
          title: '运营界面的数据路径',
          code: `Client Component\n  → TanStack Query hook\n  → /api/restaurants/:restaurantId/...\n  → Route Handler: auth + validation\n  → Repository / Prisma\n  → MySQL`,
        }],
        takeaway: '共享代码让运营预览与公开体验保持一致；权限检查和运行时输入验证仍应由服务端独立完成。',
      },
      {
        id: 'product-loop', number: 'D', label: '产品数据闭环', title: '把顾客互动与订阅状态接回运营系统',
        lead: '菜单发布后，系统记录有限的互动信号，并把支付平台的生命周期映射到本地订阅状态。',
        paragraphs: [
          'Stat 以事件类型、目标类型、目标 ID/名称、数值、metadata 和时间构成通用事件记录。当前代码能确认的行为包括菜品详情打开、分类选择、分享和预订点击。分析 Repository 按餐厅和日期过滤后聚合数据，运营页用图表展示趋势。这里的“菜品浏览”代表打开详情，不等于卡片曝光；代码没有订单完成归因，因此不应称为完整转化漏斗。',
          '支付流程由服务端创建 Stripe Checkout Session；回跳页面只负责用户体验，签名 Webhook 才负责处理 checkout 完成及订阅更新/取消事件，并同步本地 Subscription。Onboarding 根据本地订阅状态决定后续入口。外部事件可能重试，正式运营还应考虑事件去重、幂等更新、失败重放和状态对账。',
        ],
        files: ['prisma/schema.prisma · Stat / Subscription', 'src/lib/stats/index.ts', 'src/app/api/restaurants/[restaurantId]/stats/route.ts', 'src/lib/stripe/index.ts', 'src/app/api/webhooks/stripe/route.ts'],
        snippets: [{
          title: '订阅状态由签名 Webhook 同步',
          code: `const event = stripe.webhooks.constructEvent(\n  rawBody,\n  signature,\n  process.env.STRIPE_WEBHOOK_SECRET,\n)\n\nswitch (event.type) {\n  case 'checkout.session.completed':\n  case 'customer.subscription.updated':\n  case 'customer.subscription.deleted':\n    await syncSubscription(event.data.object)\n}`,
        }],
        takeaway: '事件口径要与实际埋点一致；Webhook 是支付状态同步边界，后续需要围绕重试和对账设计运维能力。',
      },
      {
        id: 'deployment', number: 'E', label: '本地开发与部署', title: '从环境配置到 AWS Amplify 构建',
        lead: '部署配置能说明应用如何构建，但不能代替完整的生产运维方案。',
        paragraphs: [
          '本地启动需要 Node.js、pnpm、MySQL 和外部服务凭证。`.env.example` 列出数据库、Auth.js、Google、Resend、OpenAI、地图和 Stripe 等配置；代码还读取 S3 相关变量，但样例文件没有列全。开发者需要先准备数据库和第三方服务，再生成 Prisma Client、执行迁移、填入环境变量并启动 Next.js。',
          '`amplify.yml` 配置 pnpm 依赖安装、Next.js build、`.next` 构建产物和缓存目录，并将托管环境中的一组环境变量写入构建环境。当前 S3 上传策略使用 `public-read` ACL，并由解析服务通过对象 URL 读取文件；改为私有对象时，也需要把读取路径改为预签名 GET 或服务端 SDK。另一个发布前应立即处理的问题是 `next.config.mjs` 会在加载时输出 `DATABASE_URL`，可能把数据库凭证写进构建日志。仓库没有覆盖基础设施即代码、环境晋级、数据库备份、回滚、告警或监控，复现文章会把已有步骤和待补齐的生产实践分开列出。',
        ],
        files: ['package.json', '.env.example', 'prisma/migrations/', 'amplify.yml', 'src/lib/services/s3-presigned.ts'],
        snippets: [{
          title: 'Amplify 构建配置的关键部分',
          code: `preBuild:\n  commands:\n    - npm install -g pnpm@9.6.0\n    - pnpm install\nbuild:\n  commands:\n    - pnpm run build\nartifacts:\n  baseDirectory: .next`,
        }],
        takeaway: '可复现的部署说明必须列出依赖服务、变量来源、迁移步骤和构建配置；生产可靠性还需要监控、备份、回滚和密钥管理。',
      },
    ],
    operationsTitle: '复现环境清单',
    operations: [
      '应用：Next.js 14、React 18、TypeScript；包管理器版本由 packageManager 字段固定为 pnpm 9.6.0。',
      '数据：MySQL + Prisma schema/migrations；本地开发使用独立数据库，不复用生产凭证。',
      '外部服务：Auth.js 登录提供方、Resend 邮件、S3 存储桶、OpenAI API、Google Maps、Stripe 测试环境。',
      '部署：配置 Amplify 环境变量后触发构建；上线前确认 S3 变量、Webhook 地址、数据库迁移和资源访问策略。',
    ],
    reviewKicker: '05 / 设计复盘',
    reviewTitle: '当前实现、风险与下一步演进',
    reviewLead: '工程质量不只体现在功能跑通，也体现在能辨认系统的信任边界，并按影响排序后续工作。',
    reviewItems: [
      { title: '先守住写入与租户边界', current: '核心编辑和导入路径有登录及餐厅归属检查；stats 接口没有等价的读取授权和事件 schema。数据访问也分布在 Repository 与直接 Prisma 调用中。', next: '统一服务端 schema 校验和租户授权入口；限制公开事件写入，并为分析读取强制检查餐厅归属。' },
      { title: '提高 AI 导入的安全性与可恢复性', current: '用户预览后一次性提交；确认 payload 没有服务端 schema parse，日志/telemetry 会记录原始解析内容。S3 对象使用 public-read。', next: '增加阶段化错误、二次校验、可编辑纠错和重复检测；采用私有对象与短时读取授权，并定义内容留存策略。' },
      { title: '补齐生产操作能力', current: '仓库包含 Amplify 构建配置和数据库迁移；没有看到完整的 IaC、监控告警、备份与回滚流程。`next.config.mjs` 还会输出 DATABASE_URL。', next: '移除敏感配置日志，为迁移、Webhook 重试、文件生命周期和环境发布建立可审计流程，并补上关键路径测试与告警。' },
    ],
    closingTitle: '从一条链路理解整个系统',
    closing: 'Munch 的工程主线是把餐厅菜单从原始文件转成可维护的数据，再通过共享渲染器发布给顾客，并把互动与订阅状态反馈到运营侧。理解这条主线后，路由结构、领域模型、AI 导入、支付 Webhook 和部署配置就能组成一幅完整的系统图。',
  },
  en: {
    projectExperienceLabel: 'PROJECT EXPERIENCE',
    projectNameLabel: 'Project name',
    projectPeriodLabel: 'Period',
    projectDescriptionLabel: 'Project description',
    responsibilitiesLabel: 'Responsibilities & outcomes',
    projectDescription: 'A digital menu SaaS for restaurants. It turns PDF and CSV menu files into branded, shareable guest menus. Operators manage dishes, categories, and filter tags, configure the guest experience, and review engagement data.',
    responsibilities: [
      'Built the PDF/CSV import flow: direct uploads to S3 through presigned requests, text extraction, GPT-4o-mini structured output, Zod validation, human review, and transactional persistence with Prisma.',
      'Built the restaurant workspace and public guest menu, reusing one Renderer for editor preview and published pages, with theme settings, category/tag filtering, and shareable dish links.',
      'Built menu engagement analytics: recorded dish-detail opens, category selections, shares, and booking clicks, with date-range aggregation and charts.',
      'Integrated Stripe subscription billing: created Checkout Sessions, processed signed subscription lifecycle webhooks, and synced local subscription state for product access decisions.',
    ],
    heroKicker: 'ENGINEERING CASE STUDY · HOSPITALITY SAAS',
    heroTitle: 'From a menu file to an operable digital product',
    heroLead: 'Munch turns existing restaurant menu files into editable, publishable, and measurable digital menus. This article follows the codebase from product constraints through its modules, data model, AI import flow, client/server boundaries, and deployment configuration.',
    stackLabel: 'CORE TECHNOLOGY',
    problemKicker: '01 / PRODUCT CONSTRAINTS',
    problemTitle: 'Three jobs shape the system',
    problems: [
      { title: 'Operators · Build a menu', text: 'Turn existing PDF/CSV files into editable data, then manage dishes, prices, categories, tags, and brand styling.' },
      { title: 'Guests · Browse and act', text: 'Open a restaurant-specific page, switch menus, filter dishes, view details, share items, or follow a booking link.' },
      { title: 'Product · Keep operating', text: 'Record menu engagement, provide date-range analytics, and sync subscription state from the payment provider.' },
    ],
    architectureKicker: '02 / SYSTEM MAP',
    architectureTitle: 'One Next.js application serves two experiences and server capabilities',
    architectureCaption: 'The repository is a single-app codebase: public menus, the operator workspace, and APIs run through one Next.js App Router application. S3, OpenAI, MySQL, and Stripe integrate as external dependencies.',
    architectureLayers: [
      { title: 'Product entry points', detail: 'Two user journeys inside one application', items: ['Guest · src/app/[publicUrl]', 'Operator · src/app/app/editor/[restaurantId]'] },
      { title: 'UI and requests', detail: 'Server pages handle entry and data assembly; client components power editing and interaction.', items: ['src/components', 'src/hooks/api · src/hooks/queries', 'src/components/menu-renderer'] },
      { title: 'Server modules', detail: 'Route Handlers receive product requests and coordinate AI, file, billing, and data modules.', items: ['src/app/api', 'src/lib/ai · src/lib/services', 'src/lib/stripe · src/lib/stats'] },
      { title: 'Storage and integrations', detail: 'MySQL stores relational data, S3 stores files, OpenAI structures menu text, and Stripe events update billing state.', items: ['Prisma · MySQL', 'Amazon S3 · OpenAI · Stripe', 'AWS Amplify build config'] },
    ],
    directoryTitle: 'Codebase directory map',
    directoryCaption: 'Follow a feature from its route to the UI, business module, and data model.',
    directory: `munch/\n├── src/\n│   ├── app/                         # Pages, layouts, API Route Handlers\n│   │   ├── [publicUrl]/              # Public guest menu\n│   │   ├── app/editor/[restaurantId]/ # Restaurant workspace\n│   │   └── api/                      # Restaurant, import, stats, payment, webhooks\n│   ├── components/                  # Menu, appearance, analytics, shared UI\n│   │   ├── menu-renderer/            # Shared guest and editor-preview renderer\n│   │   ├── appearance/               # Menu and theme editor\n│   │   └── menu/                     # Upload and confirmation UI\n│   ├── hooks/                       # Client API, queries, and caching\n│   └── lib/                         # AI, services, repositories, Stripe, stats\n├── prisma/\n│   ├── schema.prisma                # Domain model and relations\n│   └── migrations/                  # Database migrations\n├── .env.example                     # Local configuration sample\n├── amplify.yml                     # AWS Amplify build configuration\n└── package.json                    # One Next.js app and its scripts`,
    buildKicker: '03 / BUILDING FROM ZERO',
    buildTitle: 'Set the boundaries first, then close the product loop',
    buildSteps: [
      { title: '1. Create the app skeleton', detail: 'Set up Next.js App Router, shared providers, UI primitives, and environment conventions.', code: 'src/app · src/components/providers.tsx' },
      { title: '2. Define the domain and persistence', detail: 'Model users, restaurants, menus, dishes, and classifications before evolving the database with migrations.', code: 'prisma/schema.prisma · prisma/migrations/' },
      { title: '3. Establish identity and workspace boundaries', detail: 'Add Auth.js, then validate sessions and restaurant ownership in workspace and mutation paths.', code: 'src/auth.ts · src/app/app/editor/' },
      { title: '4. Make menus editable and publishable', detail: 'Start with manual editing and public rendering, then add import, filters, themes, and sharing.', code: 'src/components/appearance · src/components/menu-renderer/' },
      { title: '5. Integrate external services and deploy', detail: 'Add S3, OpenAI, Stripe, and analytics, then configure the cloud build.', code: 'src/lib · amplify.yml' },
    ],
    localSetupTitle: 'Local commands and runtime configuration',
    localSetupCommands: `pnpm install\ncp .env.example .env.local\n# Fill in MySQL, Auth, S3, OpenAI, Maps, and Stripe values\npnpm prisma:generate\npnpm exec prisma migrate deploy\npnpm dev\n\n# Production build\npnpm run build`,
    runtimeEnvVars: ['DATABASE_URL', 'AUTH_SECRET', 'AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET', 'AUTH_RESEND_KEY / AUTH_SMTP_FROM', 'S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY', 'S3_REGION / S3_BUCKET_NAME', 'OPENAI_API_KEY', 'GOOGLE_MAPS_API_KEY', 'STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET', 'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY', 'BASE_URL'],
    chaptersKicker: '04 / IMPLEMENTATION WALKTHROUGH',
    chaptersTitle: 'Follow the key flows to understand the design choices',
    domainDiagramTitle: 'Restaurant menu domain model',
    importDiagramTitle: 'Menu import: file to transaction',
    productMockupTitle: 'Operator workspace and guest menu',
    deploymentDiagramTitle: 'From code commit to a running app',
    chapters: [
      {
        id: 'domain-model', number: 'A', label: 'DATA AND TENANT BOUNDARIES', title: 'Model the menu as relationships, not a JSON blob',
        lead: 'Menus need to be edited, filtered, analyzed, and shared, so the model needs to preserve how the entities relate.',
        paragraphs: [
          'The ownership chain is User → Restaurant → Menu → Dish. A restaurant owns its public URL, theme settings, categories, and filter groups; Tags belong to Filters. DishToCategory and DishToTag connect dishes to classifications so filters and updates use relational queries instead of parsing strings. Feedback, Stat, and Subscription serve separate lifecycles.',
          'The Prisma schema expresses constraints through relations, cascading deletes, a unique publicUrl, and unique dish/classification pairs. Restaurant creation initializes default filters and tags in a transaction; menu import writes menus, dishes, and relations in another transaction. One domain constraint to revisit is Dish.price being a Float: monetary values usually need integer minor units or Decimal, with explicit currency and rounding rules. Repositories wrap common queries, while some pages and Route Handlers still access Prisma directly, so authorization and data access conventions are not fully centralized.',
          'Tenant isolation follows the current product model: a signed-in user manages their own restaurant. The editor layout and most write endpoints check the session and restaurant ownership. Analytics endpoints need a separate review; a protected page does not imply that every API has equivalent authorization.',
        ],
        files: ['prisma/schema.prisma', 'src/lib/prisma/repositories/restaurant.repository.ts', 'src/app/app/editor/[restaurantId]/layout.tsx'],
        snippets: [{
          title: 'Core entity relationships (field mappings and timestamps omitted)',
          code: `model Restaurant {\n  id         String @id @default(cuid())\n  userId     String\n  menus      Menu[]\n  categories Category[]\n  filters    Filter[]\n}\n\nmodel Menu {\n  id           String @id @default(cuid())\n  restaurantId String\n  dishes       Dish[]\n}\n\nmodel Dish {\n  id         String @id @default(cuid())\n  menuId     String\n  price      Float\n  categories DishToCategory[]\n  tags       DishToTag[]\n}`,
        }],
        takeaway: 'Relational modeling supports queryability and consistency. Tenant isolation must be enforced at server request boundaries, not inferred from frontend routes.',
      },
      {
        id: 'menu-ingestion', number: 'B', label: 'CORE ENGINEERING FLOW', title: 'Let AI extract candidates; let product boundaries decide what persists',
        lead: 'The hard part is turning untrusted source text and model output into editable, queryable business records.',
        paragraphs: [
          'The client accepts PDF and CSV files up to 10 MB. When the user requests upload authorization, a Route Handler checks the session, file type, and restaurant ownership, then signs a short-lived S3 POST. The browser uploads directly, so the application server does not proxy the file body.',
          'The parse endpoint selects a parser by file type: csv-parse reads CSV rows and values; the PDF parser extracts the embedded text layer page by page. The AI SDK then calls GPT-4o-mini with a Zod schema for menu, dish, price, category, and tag fields. The schema constrains the shape, but cannot guarantee semantic correctness or read text from scanned images; the current implementation has no OCR.',
          'Parsed output returns to the client for preview. After confirmation, the write endpoint checks restaurant ownership again and uses a Prisma transaction for the menu, categories, filters, tags, dishes, and relation rows. This separates model output from persisted product state.',
          'Following the flow further reveals a few places to tighten: the prompt treats dish descriptions as optional while the schema requires a string; the confirm endpoint casts request JSON to a TypeScript type without runtime validation before persistence; the parser logs the full prompt, and telemetry records inputs and outputs. The next steps are to align the prompt and schema, validate the request again before writing, define retention rules for menu content in logs and telemetry, and make upload, parsing, and commit stages recoverable.',
        ],
        files: ['src/components/menu/upload-menu-dialog.tsx', 'src/app/api/restaurants/[restaurantId]/menu-upload/route.ts', 'src/lib/ai/file-parser/', 'src/lib/ai/menu-parser.ts', 'src/app/api/restaurants/[restaurantId]/menu-upload/confirm/route.ts'],
        snippets: [{
          title: 'Validate model output before using it in the application',
          code: `const result = await generateObject({\n  model: openai('gpt-4o-mini'),\n  schema: menuSchema,\n  prompt,\n})\n\nconst menu = menuSchema.parse(result.object)\n// Preview first; persist only after explicit confirmation.`,
        }, {
          title: 'Use a transaction as the atomic write boundary',
          code: `const saved = await prisma.$transaction(async (tx) => {\n  return tx.menu.create({\n    data: {\n      name: parsed.menu.name,\n      restaurantId,\n      dishes: { create: buildDishWrites(parsed) },\n    },\n  })\n})`,
        }],
        takeaway: 'Reliable AI features rely on layered boundaries: authorization, parsing, structural validation, human review, server-side validation, and atomic persistence.',
      },
      {
        id: 'client-server', number: 'C', label: 'CLIENT/SERVER COLLABORATION', title: 'The client owns interaction; the server owns data and access boundaries',
        lead: 'The guest and operator experiences are different routes in one Next.js app, coordinated through Route Handlers and data-access modules.',
        paragraphs: [
          'A guest request to `/[publicUrl]` resolves the restaurant and menu relations on the server, builds page metadata, and passes the data to the Renderer. When an operator enters `/app/editor/[restaurantId]`, the layout uses Auth.js to load the session and verify restaurant ownership. Both paths share the application, domain model, and deployment artifact.',
          'Client components in the workspace call Route Handlers under `/api`; React Query manages request caching and refreshes data after mutations. Route Handlers call repositories or Prisma and coordinate AI, S3, analytics, and billing modules. The public page and editor preview reuse the Renderer, with preview mode adjusting some interactions.',
          'This is the boundary implemented in the repository: one application codebase, not a monorepo with separately deployed frontends and backend services. It avoids cross-service deployment and API-version coordination, while business rules remain distributed across pages, Route Handlers, repositories, and service modules. Input contracts and authorization can be centralized further.',
        ],
        files: ['src/app/[publicUrl]/page.tsx', 'src/app/app/editor/[restaurantId]/layout.tsx', 'src/components/appearance/preview.tsx', 'src/components/menu-renderer/index.tsx', 'src/hooks/queries/'],
        snippets: [{
          title: 'Server-side data assembly for the public page (excerpt)',
          code: `const restaurant = await restaurantRepository\n  .findByPublicUrl(params.publicUrl)\n\nif (!restaurant) return <RestaurantNotFound />\nreturn <Renderer restaurant={restaurant} />`,
        }, {
          title: 'Workspace data path',
          code: `Client Component\n  → TanStack Query hook\n  → /api/restaurants/:restaurantId/...\n  → Route Handler: auth + validation\n  → Repository / Prisma\n  → MySQL`,
        }],
        takeaway: 'Shared code keeps the preview aligned with the published menu; the server must still enforce authorization and runtime validation independently.',
      },
      {
        id: 'product-loop', number: 'D', label: 'PRODUCT DATA LOOP', title: 'Feed guest engagement and subscription state back into operations',
        lead: 'After publishing, the product records a limited set of engagement signals and maps payment events to local subscription state.',
        paragraphs: [
          'Stat records an event type, target type, target ID/name, value, optional metadata, and timestamp. The code currently records dish-detail opens, category selections, shares, and booking clicks. The analytics repository filters by restaurant and date, then aggregates results for charts. A “dish view” means a detail opened, not a card impression; there is no order-completion attribution, so this is not a full conversion funnel.',
          'The server creates Stripe Checkout Sessions. The return page provides user feedback, while a signed Webhook handles checkout completion and subscription update/deletion events, then syncs the local Subscription record. Onboarding uses the local status to determine access. Production operations should also account for webhook retries, idempotent updates, replay, and reconciliation.',
        ],
        files: ['prisma/schema.prisma · Stat / Subscription', 'src/lib/stats/index.ts', 'src/app/api/restaurants/[restaurantId]/stats/route.ts', 'src/lib/stripe/index.ts', 'src/app/api/webhooks/stripe/route.ts'],
        snippets: [{
          title: 'A signed webhook synchronizes subscription state',
          code: `const event = stripe.webhooks.constructEvent(\n  rawBody,\n  signature,\n  process.env.STRIPE_WEBHOOK_SECRET,\n)\n\nswitch (event.type) {\n  case 'checkout.session.completed':\n  case 'customer.subscription.updated':\n  case 'customer.subscription.deleted':\n    await syncSubscription(event.data.object)\n}`,
        }],
        takeaway: 'Keep metric names aligned with the events actually collected. Webhooks are a billing-state boundary that need retry and reconciliation practices.',
      },
      {
        id: 'deployment', number: 'E', label: 'LOCAL DEVELOPMENT AND DEPLOYMENT', title: 'From environment setup to AWS Amplify build',
        lead: 'Deployment configuration explains how the app is built; it does not by itself define a complete production operations plan.',
        paragraphs: [
          'Local development needs Node.js, pnpm, MySQL, and external service credentials. `.env.example` lists database, Auth.js, Google, Resend, OpenAI, Maps, and Stripe settings; the code also reads S3 variables that the sample does not fully list. The commands below apply the checked-in migrations rather than creating a new schema from scratch. A developer still needs to provision the database and service accounts before starting Next.js.',
          '`amplify.yml` installs dependencies with pnpm, runs the Next.js build, publishes `.next`, and caches build and dependency directories. The application uses S3 for uploaded objects and MySQL for business data. The current S3 flow grants uploaded objects public-read access, so a production setup should assess whether that visibility is acceptable or switch the parser to private-object access. The build config does not document infrastructure-as-code, environment promotion, database backups, rollback, alerts, or monitoring. Also, `next.config.mjs` currently prints `DATABASE_URL` when loaded; remove that log before builds that can write to shared logs.',
        ],
        files: ['package.json', '.env.example', 'prisma/migrations/', 'amplify.yml', 'src/lib/services/s3-presigned.ts'],
        snippets: [{
          title: 'Key parts of the Amplify build configuration',
          code: `preBuild:\n  commands:\n    - npm install -g pnpm@9.6.0\n    - pnpm install\nbuild:\n  commands:\n    - pnpm run build\nartifacts:\n  baseDirectory: .next`,
        }],
        takeaway: 'Reproducible deployment instructions need service prerequisites, environment variables, migration steps, and build configuration; production reliability also needs monitoring, backup, rollback, and secret management.',
      },
    ],
    operationsTitle: 'Reproduction checklist',
    operations: [
      'Application: Next.js 14, React 18, and TypeScript; packageManager pins pnpm 9.6.0.',
      'Data: MySQL with Prisma schema and migrations; use a separate local database and credentials.',
      'External services: Auth.js provider, Resend email, S3 bucket, OpenAI API, Google Maps, and Stripe test mode.',
      'Deployment: configure Amplify environment variables, then verify S3 settings, Webhook URL, database migrations, and resource access policies before release.',
    ],
    reviewKicker: '05 / ENGINEERING REVIEW',
    reviewTitle: 'Current state, risks, and the next evolution',
    reviewLead: 'Engineering quality includes recognizing trust boundaries and prioritizing follow-up work by impact.',
    reviewItems: [
      { title: 'Protect writes and tenant boundaries first', current: 'Core editing and import paths check sessions and restaurant ownership; the stats API lacks equivalent read authorization and an event schema. Data access varies between repositories and direct Prisma calls.', next: 'Standardize server-side schemas and authorization entry points; constrain public events and require ownership for analytics reads.' },
      { title: 'Make AI import safer and recoverable', current: 'Users preview results before one write; the confirm payload is not parsed again, logs/telemetry include source content, and S3 uploads use public-read ACLs.', next: 'Add stage-specific errors, revalidation, editable corrections, duplicate detection, private objects with short-lived access, and a clear retention policy.' },
      { title: 'Complete production operations', current: 'The repo includes Amplify build configuration and database migrations; full IaC, monitoring, backup, and rollback flows are not documented. next.config.mjs logs DATABASE_URL.', next: 'Remove sensitive config logging, create auditable paths for migrations, webhook retries, file lifecycle, environment releases, and add key-path tests and alerts.' },
    ],
    closingTitle: 'Understand the system through one end-to-end flow',
    closing: 'Munch turns restaurant menu files into maintainable data, publishes them through a shared renderer, and feeds engagement and subscription state back into the workspace. That thread connects the routes, domain model, AI import, billing webhooks, and deployment configuration into one system.',
  },
};

function ArchitectureMap({ copy }: { copy: Copy }) {
  return <figure aria-label={copy.architectureTitle} className="not-prose overflow-hidden rounded-2xl border border-border bg-surface">
    <div className="grid divide-y divide-border lg:grid-cols-4 lg:divide-x lg:divide-y-0">
      {copy.architectureLayers.map((layer, index) => <div key={layer.title} className="relative p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-full border border-border bg-background font-mono text-xs text-muted-foreground">0{index + 1}</span>
          <h3 className="m-0 text-sm font-semibold text-foreground">{layer.title}</h3>
        </div>
        <p className="mb-3 mt-0 text-xs leading-relaxed text-muted-foreground">{layer.detail}</p>
        <ul className="m-0 grid list-none gap-2 p-0">
          {layer.items.map((item) => <li key={item} className="rounded-lg border border-border-subtle bg-background px-3 py-2 font-mono text-[11px] leading-relaxed text-foreground">{item}</li>)}
        </ul>
        {index < copy.architectureLayers.length - 1 && <span aria-hidden="true" className="absolute -right-3 top-8 z-10 hidden size-6 items-center justify-center rounded-full border border-border bg-background font-mono text-xs text-muted-foreground lg:flex">→</span>}
      </div>)}
    </div>
    <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5">{copy.architectureCaption}</figcaption>
  </figure>;
}

function DomainDiagram({ title, locale }: { title: string; locale: Locale }) {
  const chinese = locale === 'zh-CN';
  const rows = chinese
    ? [['User', '用户'], ['Restaurant', '餐厅'], ['Menu', '菜单'], ['Dish', '菜品']]
    : [['User', 'account'], ['Restaurant', 'tenant'], ['Menu', 'collection'], ['Dish', 'item']];
  return <figure aria-label={title} className="not-prose my-6 rounded-xl border border-border bg-background p-4 sm:p-5">
    <figcaption className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</figcaption>
    <div className="grid gap-2 sm:grid-cols-4">
      {rows.map(([name, detail], index) => <div key={name} className="flex items-center gap-2 sm:block">
        <div className="min-w-0 flex-1 rounded-lg border border-border bg-surface p-3">
          <p className="m-0 font-mono text-xs text-foreground">{name}</p>
          <p className="mb-0 mt-1 text-[11px] text-muted-foreground">{detail}</p>
        </div>
        {index < rows.length - 1 && <span aria-hidden="true" className="text-muted-foreground sm:hidden">↓</span>}
        {index < rows.length - 1 && <span aria-hidden="true" className="hidden py-1 text-center font-mono text-muted-foreground sm:block">1 ── * ↓</span>}
      </div>)}
    </div>
    <div className="mt-3 grid gap-2 border-t border-border pt-3 sm:grid-cols-3">
      {(chinese
        ? [['Category', 'Restaurant → Category → DishToCategory'], ['Filter / Tag', 'Restaurant → Filter → Tag → DishToTag'], ['Stat / Subscription', '独立的互动与计费生命周期']]
        : [['Category', 'Restaurant → Category → DishToCategory'], ['Filter / Tag', 'Restaurant → Filter → Tag → DishToTag'], ['Stat / Subscription', 'Separate engagement and billing lifecycles']]
      ).map(([name, detail]) => <div key={name} className="rounded-lg bg-surface-raised px-3 py-2">
        <p className="m-0 font-mono text-[11px] text-foreground">{name}</p><p className="mb-0 mt-1 text-[10px] leading-relaxed text-muted-foreground">{detail}</p>
      </div>)}
    </div>
  </figure>;
}

function ImportPipeline({ title, locale }: { title: string; locale: Locale }) {
  const steps = locale === 'zh-CN'
    ? [
      ['01', '授权上传', 'Route Handler 校验登录、文件类型与餐厅归属，签发 S3 预签名 POST。', 'POST · menu-upload'],
      ['02', '直传文件', '浏览器将 PDF/CSV 直接传到 S3，最大 10 MB。', 'MenuUploadService'],
      ['03', '抽取文本', 'CSV 解析列和值；PDF 提取内嵌文本层。', 'FileParserFactory'],
      ['04', '结构化识别', 'GPT-4o-mini 按菜单 schema 生成候选对象，Zod 运行时校验。', 'menu-parser.ts'],
      ['05', '预览确认', '运营人员检查解析结果后明确提交。', 'UploadMenuDialog'],
      ['06', '事务落库', '再次校验餐厅归属，并原子写入菜单及关联关系。', 'confirm/route.ts'],
    ]
    : [
      ['01', 'Authorize upload', 'A Route Handler checks identity, file type, and restaurant ownership before signing an S3 POST.', 'POST · menu-upload'],
      ['02', 'Upload directly', 'The browser sends the PDF/CSV to S3; the client limit is 10 MB.', 'MenuUploadService'],
      ['03', 'Extract text', 'CSV columns and values are parsed; PDFs use their embedded text layer.', 'FileParserFactory'],
      ['04', 'Structure data', 'GPT-4o-mini returns a menu-shaped candidate, validated at runtime with Zod.', 'menu-parser.ts'],
      ['05', 'Review results', 'The operator inspects the parsed menu before explicitly submitting it.', 'UploadMenuDialog'],
      ['06', 'Commit atomically', 'Restaurant ownership is checked again; menu relations are written in a transaction.', 'confirm/route.ts'],
    ];
  return <figure aria-label={title} className="not-prose my-6 rounded-xl border border-border bg-surface p-4 sm:p-5">
    <figcaption className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</figcaption>
    <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map(([number, name, detail, code], index) => <li key={number} className="relative rounded-lg border border-border bg-background p-3">
        <div className="mb-2 flex items-center gap-2"><span className="font-mono text-[10px] text-muted-foreground">{number}</span><h4 className="m-0 text-xs font-semibold text-foreground">{name}</h4></div>
        <p className="m-0 min-h-12 text-xs leading-relaxed text-muted-foreground">{detail}</p>
        <code className="mt-3 block rounded bg-surface-raised px-2 py-1 font-mono text-[10px] text-foreground">{code}</code>
        {index < steps.length - 1 && <span aria-hidden="true" className="absolute -right-2 top-1/2 z-10 hidden size-4 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-[10px] text-muted-foreground lg:flex">›</span>}
      </li>)}
    </ol>
  </figure>;
}

function ProductMockups({ title, locale }: { title: string; locale: Locale }) {
  const chinese = locale === 'zh-CN';
  return <figure aria-label={title} className="not-prose my-6 rounded-xl border border-border bg-surface p-4 sm:p-5">
    <figcaption className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</figcaption>
    <div className="grid gap-4">
      <div className="rounded-xl border border-border bg-background p-3">
        <div className="mb-3 flex items-center justify-between border-b border-border pb-2"><span className="text-[10px] font-mono text-muted-foreground">/app/editor/:restaurantId/appearance</span><span className="rounded bg-surface-raised px-2 py-1 text-[10px] text-foreground">{chinese ? '运营端' : 'OPERATOR'}</span></div>
        <div className="grid min-h-56 grid-cols-[88px_minmax(0,1fr)] gap-3 sm:grid-cols-[144px_minmax(0,1fr)]">
          <div className="space-y-2 rounded-lg bg-surface-raised p-2">
            {[chinese ? '菜单' : 'Menus', chinese ? '分类与标签' : 'Categories', chinese ? '主题设置' : 'Appearance'].map((item, i) => <div key={item} className={`rounded px-2 py-1.5 text-[10px] ${i === 2 ? 'bg-background text-foreground' : 'text-muted-foreground'}`}>{item}</div>)}
          </div>
          <div className="rounded-lg border border-border p-3">
            <p className="m-0 text-xs font-semibold text-foreground">{chinese ? '顾客端预览' : 'Guest preview'}</p>
            <div className="mt-3 flex gap-2"><div className="size-8 rounded-full bg-surface-raised" /><div><div className="h-2 w-24 rounded bg-surface-raised" /><div className="mt-1.5 h-1.5 w-16 rounded bg-surface-raised" /></div></div>
            <div className="mt-3 flex gap-1.5">{['Menu', 'Drinks', 'Dessert'].map((item, i) => <span key={item} className={`rounded-full px-2 py-1 text-[9px] ${i === 0 ? 'bg-foreground text-background' : 'bg-surface-raised text-muted-foreground'}`}>{item}</span>)}</div>
            {[1, 2].map((item) => <div key={item} className="mt-3 flex items-center justify-between border-t border-border pt-2"><div><div className="h-1.5 w-24 rounded bg-surface-raised" /><div className="mt-1.5 h-1 w-32 rounded bg-surface-raised" /></div><span className="text-[9px] text-muted-foreground">$18</span></div>)}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 px-2 text-[10px] font-mono text-muted-foreground"><span className="h-px flex-1 bg-border" /><span>{chinese ? '共享 Renderer · 预览与发布复用同一套菜单视图' : 'SHARED RENDERER · SAME MENU VIEW IN PREVIEW AND PUBLICATION'}</span><span className="h-px flex-1 bg-border" /></div>
      <div className="rounded-xl border border-border bg-background p-3">
        <div className="mb-3 flex items-center justify-between border-b border-border pb-2"><span className="text-[10px] font-mono text-muted-foreground">/[publicUrl]</span><span className="rounded bg-surface-raised px-2 py-1 text-[10px] text-foreground">{chinese ? '顾客端' : 'GUEST'}</span></div>
        <div className="mx-auto min-h-56 max-w-64 rounded-[1.4rem] border-4 border-foreground/80 bg-surface p-2">
          <div className="rounded-[1rem] bg-background p-3">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-surface-raised" />
            <div className="mx-auto size-10 rounded-full bg-surface-raised" />
            <p className="mb-0 mt-2 text-center text-xs font-semibold text-foreground">Munch Restaurant</p>
            <div className="mt-3 flex justify-center gap-1.5">{['Dinner', 'Lunch'].map((item, i) => <span key={item} className={`rounded-full px-2 py-1 text-[9px] ${i === 0 ? 'bg-foreground text-background' : 'bg-surface-raised text-muted-foreground'}`}>{item}</span>)}</div>
            <div className="mt-3 rounded-lg border border-border p-2"><div className="flex items-center justify-between"><span className="text-[10px] font-medium text-foreground">Roasted seasonal vegetables</span><span className="text-[9px] text-muted-foreground">$18</span></div><p className="mb-0 mt-1 text-[9px] text-muted-foreground">{chinese ? '分享链接可定位到这道菜' : 'Share link opens this dish'}</p></div>
            <div className="mt-2 h-2 rounded bg-surface-raised" />
          </div>
        </div>
      </div>
    </div>
  </figure>;
}

function DeploymentDiagram({ title, locale }: { title: string; locale: Locale }) {
  const stages = locale === 'zh-CN'
    ? [['代码提交', 'Git 仓库'], ['安装依赖', 'pnpm 9.6.0'], ['注入配置', 'Amplify 环境变量'], ['构建应用', 'pnpm run build'], ['发布产物', '.next + cache']]
    : [['Code commit', 'Git repository'], ['Install', 'pnpm 9.6.0'], ['Load config', 'Amplify env vars'], ['Build', 'pnpm run build'], ['Publish', '.next + cache']];
  return <figure aria-label={title} className="not-prose my-6 rounded-xl border border-border bg-surface p-4 sm:p-5">
    <figcaption className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</figcaption>
    <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {stages.map(([name, detail], index) => <li key={name} className="relative rounded-lg border border-border bg-background p-3">
        <span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span><p className="mb-1 mt-2 text-xs font-semibold text-foreground">{name}</p><p className="m-0 break-words font-mono text-[10px] leading-relaxed text-muted-foreground">{detail}</p>
        {index < stages.length - 1 && <span aria-hidden="true" className="absolute -right-2 top-1/2 z-10 hidden size-4 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-[10px] text-muted-foreground lg:flex">›</span>}
      </li>)}
    </ol>
  </figure>;
}

function FileReferences({ files, label }: { files: string[]; label: string }) {
  return <details className="rounded-lg border border-border bg-background">
    <summary className="cursor-pointer list-none px-3 py-2.5 text-xs font-semibold text-foreground marker:hidden">{label}</summary>
    <ul className="m-0 grid list-none gap-1 border-t border-border px-3 py-3">
      {files.map((file) => <li key={file} className="break-all font-mono text-[11px] leading-relaxed text-muted-foreground">{file}</li>)}
    </ul>
  </details>;
}

export function getMunchProjectExperience(locale: Locale) {
  const copy = copyByLocale[locale];
  return { description: copy.projectDescription, responsibilities: copy.responsibilities };
}

export default function MunchCaseStudy({ locale }: { locale: Locale }) {
  const project = getResumeProject(locale, 'munch');
  const copy = copyByLocale[locale];
  const isChinese = locale === 'zh-CN';
  const sectionLabels = isChinese
    ? { files: '对应模块与文件' }
    : { files: 'Modules and files' };

  return <div className="not-prose space-y-12 sm:space-y-16">
    <section aria-labelledby="project-experience-heading" className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id="project-experience-heading" className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{copy.projectExperienceLabel}</p>
      <dl className="grid gap-4 sm:grid-cols-[140px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{copy.projectNameLabel}</dt>
        <dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.projectPeriodLabel}</dt>
        <dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.projectDescriptionLabel}</dt>
        <dd className="m-0 text-sm leading-relaxed text-muted-foreground">{copy.projectDescription}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.responsibilitiesLabel}</dt>
        <dd className="m-0">
          <ol className="m-0 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground">
            {copy.responsibilities.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </dd>
      </dl>
    </section>

    <header className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-10">
      <div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full border border-border sm:size-96" />
      <div aria-hidden="true" className="absolute -right-4 -top-4 size-52 rounded-full border border-border sm:size-72" />
    <div className="relative max-w-3xl space-y-5">
        <p className="m-0 text-xs font-mono tracking-[0.2em] text-muted-foreground">{copy.heroKicker} <span className="px-2">/</span> {project.category}</p>
        <h2 className="m-0 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">{copy.heroTitle}</h2>
        <p className="m-0 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{copy.heroLead}</p>
        <div className="space-y-2 pt-1">
          <p className="m-0 text-[10px] font-mono tracking-widest text-muted-foreground">{copy.stackLabel}</p>
          <div className="flex flex-wrap items-center gap-2">
            {project.stack.map((item) => <span key={item} className="rounded-full border border-border bg-background/80 px-3 py-1 text-xs text-muted-foreground">{item}</span>)}
          </div>
        </div>
      </div>
    </header>

    <section aria-labelledby="problem-heading" className="space-y-4">
      <div className="max-w-2xl">
        <p className="mb-2 text-xs font-mono tracking-widest text-muted-foreground">{copy.problemKicker}</p>
        <h2 id="problem-heading" className="m-0 text-2xl font-semibold tracking-tight text-foreground">{copy.problemTitle}</h2>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {copy.problems.map((problem, index) => <div key={problem.title} className="rounded-xl border border-border bg-background p-4 sm:p-5">
          <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span><h3 className="mb-2 mt-3 text-base font-semibold text-foreground">{problem.title}</h3><p className="m-0 text-sm leading-relaxed text-muted-foreground">{problem.text}</p>
        </div>)}
      </div>
    </section>

    <section aria-labelledby="architecture-heading" className="space-y-4">
      <div className="max-w-3xl">
        <p className="mb-2 text-xs font-mono tracking-widest text-muted-foreground">{copy.architectureKicker}</p>
        <h2 id="architecture-heading" className="m-0 text-2xl font-semibold tracking-tight text-foreground">{copy.architectureTitle}</h2>
        <p className="mb-0 mt-2 text-sm leading-relaxed text-muted-foreground">{copy.architectureCaption}</p>
      </div>
      <ArchitectureMap copy={copy} />
      <details className="group rounded-xl border border-border bg-background p-4 sm:p-5">
        <summary className="cursor-pointer list-none marker:hidden">
          <span className="flex items-center justify-between gap-4"><span><span className="block text-sm font-semibold text-foreground">{copy.directoryTitle}</span><span className="mt-1 block text-xs text-muted-foreground">{copy.directoryCaption}</span></span><span aria-hidden="true" className="font-mono text-muted-foreground transition-transform group-open:rotate-45">＋</span></span>
        </summary>
        <pre className="mb-0 mt-4 overflow-x-auto rounded-lg border border-border bg-surface-raised p-4 font-mono text-[11px] leading-6 text-foreground">{copy.directory}</pre>
      </details>
    </section>

    <section aria-labelledby="build-heading" className="space-y-4">
      <div className="max-w-2xl"><p className="mb-2 text-xs font-mono tracking-widest text-muted-foreground">{copy.buildKicker}</p><h2 id="build-heading" className="m-0 text-2xl font-semibold tracking-tight text-foreground">{copy.buildTitle}</h2></div>
      <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {copy.buildSteps.map((step) => <li key={step.title} className="rounded-xl border border-border bg-background p-4">
          <h3 className="m-0 text-sm font-semibold text-foreground">{step.title}</h3><p className="mb-3 mt-2 text-xs leading-relaxed text-muted-foreground">{step.detail}</p><code className="block break-all rounded bg-surface-raised px-2 py-1.5 font-mono text-[10px] leading-relaxed text-muted-foreground">{step.code}</code>
        </li>)}
      </ol>
    </section>

    <section aria-labelledby="chapters-heading" className="space-y-6">
      <div className="max-w-2xl"><p className="mb-2 text-xs font-mono tracking-widest text-muted-foreground">{copy.chaptersKicker}</p><h2 id="chapters-heading" className="m-0 text-2xl font-semibold tracking-tight text-foreground">{copy.chaptersTitle}</h2></div>
      <div className="space-y-12 sm:space-y-14">
        {copy.chapters.map((chapter) => <section key={chapter.id} id={chapter.id} className="scroll-mt-24">
          <div className="grid gap-4 lg:grid-cols-[180px_1fr] lg:gap-8">
            <div><p className="mb-2 text-xs font-mono tracking-widest text-muted-foreground">{chapter.number} / {chapter.label}</p><div className="hidden h-px w-12 bg-border lg:block" /></div>
            <div className="max-w-3xl">
              <h3 className="m-0 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{chapter.title}</h3>
              <p className="mb-5 mt-2 text-base font-medium leading-relaxed text-foreground">{chapter.lead}</p>
              {chapter.id === 'domain-model' && <DomainDiagram title={copy.domainDiagramTitle} locale={locale} />}
              {chapter.id === 'menu-ingestion' && <ImportPipeline title={copy.importDiagramTitle} locale={locale} />}
              {chapter.id === 'client-server' && <ProductMockups title={copy.productMockupTitle} locale={locale} />}
              {chapter.id === 'deployment' && <DeploymentDiagram title={copy.deploymentDiagramTitle} locale={locale} />}
              <div className="space-y-4 text-sm leading-7 text-muted-foreground">
                {chapter.paragraphs.map((paragraph) => <p key={paragraph} className="m-0">{paragraph}</p>)}
              </div>
              {chapter.snippets?.map((snippet) => <figure key={snippet.title} className="my-5 overflow-hidden rounded-xl border border-border bg-surface">
                <figcaption className="border-b border-border px-3 py-2 text-xs font-medium text-foreground">{snippet.title}</figcaption>
                <pre className="m-0 overflow-x-auto p-4 font-mono text-[11px] leading-6 text-muted-foreground"><code>{snippet.code}</code></pre>
              </figure>)}
              {chapter.id === 'deployment' && <div className="my-5 rounded-xl border border-border bg-surface p-4">
                <h4 className="mb-3 mt-0 text-xs font-semibold uppercase tracking-widest text-foreground">{copy.operationsTitle}</h4>
                <ul className="m-0 grid list-disc gap-2 pl-5 text-xs leading-relaxed text-muted-foreground sm:grid-cols-2">
                  {copy.operations.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <h4 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-widest text-foreground">{copy.localSetupTitle}</h4>
                <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
                  <pre className="m-0 overflow-x-auto rounded-lg border border-border bg-background p-3 font-mono text-[10px] leading-5 text-foreground">{copy.localSetupCommands}</pre>
                  <div className="rounded-lg border border-border bg-background p-3">
                    <p className="mb-2 mt-0 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{isChinese ? '需提供的环境变量' : 'REQUIRED ENVIRONMENT VARIABLES'}</p>
                    <ul className="m-0 grid list-none gap-1 p-0 sm:grid-cols-2">
                      {copy.runtimeEnvVars.map((name) => <li key={name} className="break-all rounded bg-surface-raised px-2 py-1 font-mono text-[9px] leading-relaxed text-muted-foreground">{name}</li>)}
                    </ul>
                  </div>
                </div>
              </div>}
              <blockquote className="my-5 rounded-r-lg border-l-4 border-foreground/30 bg-surface px-4 py-3 text-sm leading-relaxed text-foreground"><strong>{isChinese ? '设计要点' : 'Design note'} · </strong>{chapter.takeaway}</blockquote>
              <FileReferences files={chapter.files} label={sectionLabels.files} />
            </div>
          </div>
        </section>)}
      </div>
    </section>

    <section aria-labelledby="review-heading" className="scroll-mt-24">
      <div className="grid gap-4 lg:grid-cols-[180px_1fr] lg:gap-8">
        <div><p className="mb-2 text-xs font-mono tracking-widest text-muted-foreground">{copy.reviewKicker}</p><div className="hidden h-px w-12 bg-border lg:block" /></div>
        <div className="max-w-3xl">
          <h2 id="review-heading" className="m-0 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{copy.reviewTitle}</h2>
          <p className="mb-5 mt-2 text-sm leading-relaxed text-muted-foreground">{copy.reviewLead}</p>
          <div className="grid gap-3">
            {copy.reviewItems.map((item, index) => <div key={item.title} className="grid gap-3 rounded-xl border border-border bg-background p-4 md:grid-cols-[150px_1fr_1fr] md:gap-5">
              <h3 className="m-0 text-sm font-semibold text-foreground"><span className="mb-1 block font-mono text-[10px] text-muted-foreground">0{index + 1}</span>{item.title}</h3>
              <div><p className="mb-1 mt-0 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{isChinese ? '当前实现' : 'CURRENT STATE'}</p><p className="m-0 text-xs leading-relaxed text-muted-foreground">{item.current}</p></div>
              <div><p className="mb-1 mt-0 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{isChinese ? '下一步' : 'NEXT STEP'}</p><p className="m-0 text-xs leading-relaxed text-muted-foreground">{item.next}</p></div>
            </div>)}
          </div>
        </div>
      </div>
    </section>

    <footer className="border-t border-border pt-6">
      <h2 className="mb-2 mt-0 text-lg font-semibold text-foreground">{copy.closingTitle}</h2>
      <p className="m-0 max-w-3xl text-sm leading-relaxed text-muted-foreground">{copy.closing}</p>
    </footer>
  </div>;
}
