export type Locale = 'en' | 'zh-CN';

export type ResumeProject = {
  slug: string;
  title: string;
  company: string;
  category: string;
  period: string;
  role?: string;
  summary: string;
  architecture: string;
  architectureDirectory?: string;
  stack: string[];
  url?: string;
  featuredRank?: number;
  caseStudy?: string;
};

const en: ResumeProject[] = [
  {
    slug: 'klee', title: 'Klee', company: 'Signerlabs', category: 'AI · DESKTOP', period: '2024.08–2025.08',
    summary: 'An Electron desktop AI client that brings cloud, custom, and local model providers into one workspace for chat, knowledge, notes, and model management.',
    architecture: 'A React/Vite renderer coordinates provider and conversation settings, streaming chat, knowledge, and notes. Electron Main Process handles file access, model/kernel downloads, process lifecycle, and app updates over IPC. Model paths include cloud/custom providers, Ollama, imported local models, and a separately released Klee runtime.',
    stack: ['Electron', 'React', 'Vite', 'TypeScript', 'Supabase', 'Ollama'], url: 'https://github.com/jerikchan/klee-app', featuredRank: 1,
  },
  {
    slug: 'brushmo', title: 'Brushmo', company: 'Signerlabs', category: 'HEALTHCARE · MOBILE · API', period: '2024.08–2025.08',
    summary: 'An oral-health product with a consumer mobile app, Clinic and Admin web workspaces, and AI-assisted image analysis for teeth, food, oral-care products, and dental reports.',
    architecture: 'A pnpm/Turborepo monorepo connects Expo and Vite clients to a Hono Lambda service through a shared tRPC AppRouter. Workspace packages provide Better Auth sessions, OpenAI-based analysis and retrieval, Drizzle/PostgreSQL persistence, and S3 file uploads.',
    stack: ['React Native', 'Expo', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS Lambda'], url: 'https://brushmo.com/', featuredRank: 2,
  },
  {
    slug: 'utilitymax', title: 'UtilityMax', company: 'Signerlabs', category: 'FINANCIAL PLANNING · API', period: 'Aug 2024 — Aug 2025', role: 'Backend owner · Full-Stack Engineer',
    summary: 'A personal financial-planning service that turns income, assets, spending, work history, and retirement assumptions into lifetime cash-flow, financial-health, and social-security reports.',
    architecture: 'The Hono API validates submitted financial inputs with Zod and converts saved profiles into the shared UserInput model. Separate services calculate lifetime cash flow, financial health, and social security; a comprehensive route combines their reports and yearly trajectories. JWT protects API access, while Drizzle and PostgreSQL persist user profiles. Node.js and Docker Compose support local development.',
    stack: ['TypeScript', 'Hono', 'Zod', 'Drizzle ORM', 'PostgreSQL', 'AWS'], caseStudy: 'utilitymax',
  },
  {
    slug: 'faisco-website-builder', title: 'Faisco Website Builder', company: 'Faisco', category: 'VISUAL WEBSITE BUILDER', period: '2016.08–2020.03',
    summary: 'A self-service website builder with a PC-template product and a responsive-template editor built from the ground up.',
    architecture: 'The editing experience combines drag-and-drop interactions, composed page modules, an admin platform, and a shared component library. Work also included progressively migrating legacy jQuery areas to Vue 2 and maintaining compatibility with older browsers.',
    stack: ['JavaScript', 'jQuery', 'Vue 2'], url: 'https://jz.fkw.com/',
  },
  {
    slug: 'faisco-frontend-platform', title: 'Faisco Frontend Platform', company: 'Faisco', category: 'FRONTEND INFRASTRUCTURE', period: '2020.03–2022.09',
    summary: 'A company-level frontend platform covering package delivery, shared components, cross-platform utilities, and developer tooling.',
    architecture: 'The platform connects a private npm registry and fnpm tooling with automated build, publish, version archival, and pipeline notifications. Shared packages include Vue and uni-app components, captcha and large-file upload SDKs, rich-text editing, drag-and-drop, and monitoring capabilities.',
    stack: ['JavaScript', 'Vue', 'uni-app', 'npm tooling'],
  },
  {
    slug: 'faisco-visual-editor-engine', title: 'Visual Editor Engine', company: 'Faisco', category: 'EDITOR ENGINE · DSL', period: '2021.09–2022.09',
    summary: 'A reusable engine for composing and rendering visual page-building experiences across business products.',
    architecture: 'A shared DSL describes page components and feeds a Renderer. JSON Schema drives generated FormField property panels, while ComponentEntry registers on-demand UI modules and exposes metadata to consuming pages. The engine supports Vue and uni-app implementations.',
    stack: ['Vue', 'uni-app', 'JSON Schema', 'DSL'],
  },
  {
    slug: 'jiama-banquet-admin', title: 'Banquet Administration System', company: 'Jiama', category: 'BUSINESS ADMINISTRATION', period: '2022.10–2023.05',
    summary: 'A web administration system for banquet and hospitality operations.',
    architecture: 'Vue-based admin interface built with Ant Design and the Vben admin framework.',
    stack: ['Vue.js', 'Ant Design', 'Vben'],
  },
  {
    slug: 'jiama-driving-school-admin', title: 'Driving School Administration System', company: 'Jiama', category: 'BUSINESS ADMINISTRATION', period: '2022.10–2023.05',
    summary: 'A web administration system for driving-school student records and exam operations.',
    architecture: 'Vue-based administration interface using the Ant Design component library and Vben admin framework for student-record and exam-operations workflows.',
    stack: ['Vue.js', 'Ant Design', 'Vben'],
  },
  {
    slug: 'yiruo-ai-chat', title: 'Yiruo AI Chat', company: 'Yiruo', category: 'AI · CHAT · FRONTEND APP', period: 'Jun 2023 — Jul 2024', role: 'Frontend Developer · Multi-app frontend',
    summary: 'A browser-based AI chat application with streaming conversations, account management, settings, and subscription flows.',
    architecture: 'One of three independently buildable Next.js applications in the allaihub.chat repository. packages/web-bot uses Next.js 13 / React 18 and includes chat/free-chat, login, settings, shop/payment, Markdown rendering, and conversation state modules.',
    stack: ['React 18', 'Next.js 13', 'TypeScript', 'Zustand', 'Ant Design', 'SSE'], caseStudy: 'yiruo',
  },
  {
    slug: 'yiruo-ai-search', title: 'Yiruo AI Search', company: 'Yiruo', category: 'AI · SEARCH · FRONTEND APP', period: 'Jun 2023 — Jul 2024', role: 'Frontend Developer · Multi-app frontend',
    summary: 'A conversational AI search application for submitting natural-language prompts and reviewing synthesized answers with source links.',
    architecture: 'A standalone Next.js 14 / React 18 application in packages/web-search, with a search conversation, prompt suggestions, response modes, source display, conversation history, and shared client-side chat state.',
    stack: ['React 18', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'Zustand', 'SWR', 'SSE'], caseStudy: 'yiruo',
  },
  {
    slug: 'yiruo-ai-painting', title: 'Yiruo AI Creation & Workflows', company: 'Yiruo', category: 'AI · CREATION TOOLS · FRONTEND APP', period: 'Jun 2023 — Jul 2024', role: 'Frontend Developer · Multi-app frontend',
    summary: 'A web creation suite combining ComfyUI workflow discovery and management with online painting and lightweight creator tools.',
    architecture: 'A standalone Next.js 14 / React 18 App Router application in packages/web-painting. Routes cover workflow and model discovery, user spaces, ComfyUI, real-time canvas, text/logo/QR creation, image extraction, profiles, and subscription pages.',
    stack: ['React 18', 'Next.js 14', 'TypeScript', 'TanStack Query', 'Tiptap', 'Leafer UI', 'Tailwind CSS'], caseStudy: 'yiruo',
  },
  {
    slug: 'munch', title: 'Munch', company: 'Signerlabs', category: 'HOSPITALITY · DIGITAL MENUS', period: '2024.08–2025.08',
    summary: 'A digital menu SaaS for restaurants that turns PDF/CSV menu files into branded, shareable guest menus. Operators manage dishes, categories, and filter tags, customize the guest experience, and review customer engagement data.',
    architecture: 'A full-stack Next.js App Router application connecting a protected restaurant workspace to public, restaurant-specific menus. The editor preview and published menu share the same renderer, while Prisma persists the restaurant, menu, dish, classification, feedback, and engagement model in MySQL.',
    architectureDirectory: `munch/
├── amplify.yml                              # AWS Amplify build
├── prisma/
│   └── schema.prisma                        # MySQL domain model
└── src/
    ├── auth.ts                              # Auth.js providers and callbacks
    ├── app/
    │   ├── [publicUrl]/page.tsx             # public restaurant menu
    │   ├── app/
    │   │   ├── editor/[restaurantId]/       # workspace, appearance, analytics
    │   │   └── onboarding/page.tsx           # subscription and setup routing
    │   └── api/
    │       ├── restaurants/[restaurantId]/  # menu, upload, stats, settings APIs
    │       ├── payment/                     # Stripe Checkout verification
    │       └── webhooks/stripe/             # subscription lifecycle events
    ├── components/
    │   ├── appearance/                      # editor and live preview
    │   ├── menu-renderer/                   # shared public menu renderer
    │   └── menu/upload-menu-dialog.tsx      # PDF/CSV import UI
    ├── hooks/
    │   ├── api/                             # API clients
    │   └── queries/                         # TanStack Query hooks
    └── lib/
        ├── ai/                              # parsers and LLM extraction
        ├── prisma/repositories/             # common data access
        ├── services/s3-presigned.ts         # direct upload authorization
        ├── stats/                           # event tracking
        └── stripe/                          # Checkout and webhooks`,
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'MySQL', 'TanStack Query', 'Auth.js', 'OpenAI', 'AWS S3', 'Stripe', 'Google Maps', 'Recharts'], url: 'https://munch.link/', featuredRank: 3,
  },
  {
    slug: 'twindly', title: 'Twindly', company: 'Signerlabs', category: 'AI · SOCIAL · BACKEND', period: '2024.08–2025.08',
    summary: 'An iPhone dating app built on AI and psychology. It puts compatibility ahead of endless swiping, generating an AI compatibility score and an in-depth match insight report from profile and behavioral signals, so users can find people who truly fit and go straight to verified in-person meetups, for friendship or romance.',
    architecture: 'The Python/FastAPI backend, with Firebase services, handles profile onboarding, the core matching flow, prompt and LLM response orchestration, AI compatibility recommendation scoring, and post-match interaction.',
    stack: ['Python', 'FastAPI', 'Firebase'], url: 'https://apps.apple.com/us/app/twindly/id6698895053',
  },
  {
    slug: 'sumrey', title: 'Sumrey', company: 'Signerlabs', category: 'LEARNING · PRODUCT WEBSITE', period: '2024.08–2025.08',
    summary: 'A bilingual marketing website for an English-reading product, focused on explaining the product and directing visitors to the mobile app.',
    architecture: 'The scope covered the public website frontend: a Next.js App Router application with English/Chinese routing, reusable landing-page sections, product demos, app-download calls to action, FAQ, and policy pages.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'next-intl', 'Framer Motion'],
  },
  {
    slug: 'yepi', title: 'Yepi', company: 'Signerlabs', category: 'CREATOR MARKETPLACE · MONOREPO', period: '2024.08–2025.08',
    summary: 'A creator marketplace that connects creator profiles and published offerings with discovery, messaging, orders, payments, and seller settlements.',
    architecture: 'A pnpm/Turborepo monorepo combines an Expo mobile client, Next.js operations dashboard and website app, shared tRPC API and Hono server, with Drizzle/PostgreSQL and AWS deployment components.',
    stack: ['Expo', 'React Native', 'Next.js', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS CDK', 'AWS Lambda'],
  },
  {
    slug: 'ai-innox', title: 'AI Innox', company: 'Signerlabs', category: 'AI · LEARNING · WEB', period: '2024.08–2025.08',
    summary: 'An AI learning product with a public website and a signed-in student workspace for course learning and topic-based practice.',
    architecture: 'The Next.js frontend separates public pages and the learning workspace with App Router Route Groups, composing course dashboards, question flows, AI Tutor interactions, and upgrade UI while integrating existing auth and application services.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NextUI', 'Ant Design', 'Firebase'],
  },
  {
    slug: 'robokok', title: 'Robokok', company: 'Signerlabs', category: 'ROBOTICS · DELIVERY', period: '2024.08–2025.08',
    summary: 'A customer-facing restaurant ordering application for a Danish robot-kitchen business, covering menu selection, checkout, and account orders.',
    architecture: 'A localized Next.js App Router frontend separates the brand homepage and ordering/account flows by route group, using SWR for API data, Jotai for cross-page cart preferences, and Firebase client authentication.',
    stack: ['Next.js', 'React', 'TypeScript', 'next-intl', 'SWR', 'Jotai', 'Firebase', 'Stripe.js', 'Tailwind CSS'],
  },
  {
    slug: 'artivex', title: 'Artivex', company: 'Signerlabs', category: 'HEALTH · PRODUCT WEBSITE', period: '2024.08–2025.08',
    summary: 'A product marketing website for a health and lifestyle mobile app, presenting nutrition, workout, and emotional-wellness features.',
    architecture: 'A Next.js App Router landing page composed from a brand hero, configurable feature sections, membership/download calls to action, and MDX policy pages, with responsive presentation and motion assets.',
    stack: ['Next.js', 'React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Lottie'], url: 'https://artivex.ai/',
  },
  {
    slug: 'seefood', title: 'SeeFood', company: 'Signerlabs', category: 'AI · FOOD JOURNAL · WEBSITE', period: '2024.08–2025.08',
    summary: 'A bilingual marketing website for an AI food journal and nutrition app, introducing food/menu scanning and nutrition reports.',
    architecture: 'A localized Next.js App Router site uses next-intl message catalogs for the homepage, feature demonstrations, reviews, FAQs, app-download links, and policy pages, with locale-aware SEO metadata.',
    stack: ['Next.js', 'React', 'TypeScript', 'next-intl', 'Tailwind CSS', 'Framer Motion'], url: 'https://seefoodai.com/',
  },
  {
    slug: 'playable-creative-platform', title: 'Playable Creative Platform', company: 'FunPlus', category: 'CREATIVE TOOLS · AD TECH', period: '2025.10–2026.02',
    summary: 'A one-stop platform for managing and editing playable-ad assets across more than ten advertising channels.',
    architecture: 'A React / Next.js web platform for online asset editing and management, with channel coverage including AppLovin, Unity, Facebook, Google Ads, and Moloco.',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'],
  },
  {
    slug: 'web-playable-sdk', title: 'Web Playable SDK / Analysis', company: 'FunPlus', category: 'AD TECH · WEB SDK', period: '2025.10–2026.02',
    summary: 'A TypeScript SDK layer integrating advertising-network requirements for playable-ad experiences.',
    architecture: 'The SDK provides standardized interfaces for advertising-network integrations including MRAID, Google, Facebook, and Vungle.',
    stack: ['TypeScript', 'MRAID', 'Google Ads', 'Facebook', 'Vungle'],
  },
  {
    slug: 'cocos-playable-framework', title: 'Cocos Playable SDK / Framework', company: 'FunPlus', category: 'GAME ENGINE · PLAYABLE ADS', period: '2025.10–2026.02',
    summary: 'A collection of playable-ad frameworks and components built on Cocos Creator 3.8.x.',
    architecture: 'SDK, framework, RPG, and reusable component work built around Cocos Creator 3.8.x and TypeScript.',
    stack: ['Cocos Creator 3.8.x', 'TypeScript'],
  },
];

const zh: ResumeProject[] = [
  {
    slug: 'klee', title: 'Klee', company: 'Signerlabs', category: 'AI · 桌面端', period: '2024.08–2025.08',
    summary: '一款 Electron AI 桌面客户端，将云端、自定义和本地模型提供方整合到同一工作区，并提供对话、知识库、笔记和模型管理。',
    architecture: 'React/Vite Renderer 编排模型与会话配置、流式对话、知识库和笔记；Electron Main Process 通过 IPC 处理文件访问、模型/内核下载、进程生命周期和应用更新。模型路径覆盖云端/自定义 Provider、Ollama、本地导入模型及单独发布的 Klee 运行内核。',
    stack: ['Electron', 'React', 'Vite', 'TypeScript', 'Supabase', 'Ollama'], url: 'https://github.com/jerikchan/klee-app', featuredRank: 1,
  },
  {
    slug: 'brushmo', title: 'Brushmo', company: 'Signerlabs', category: '医疗 · 移动端 · API', period: '2024.08–2025.08',
    summary: '一款口腔健康产品，包含用户移动端、Clinic 与 Admin Web 工作区，以及牙齿、食物、口腔产品和牙科报告的 AI 图像分析。',
    architecture: 'pnpm/Turborepo monorepo 将 Expo 与 Vite 客户端连接到 Hono Lambda 服务，并通过共享 tRPC AppRouter 调用接口。工作区包提供 Better Auth 会话、基于 OpenAI 的分析与资料检索、Drizzle/PostgreSQL 持久化及 S3 文件上传。',
    stack: ['React Native', 'Expo', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS Lambda'], url: 'https://brushmo.com/', featuredRank: 2,
  },
  {
    slug: 'utilitymax', title: '效度家', company: 'Signerlabs', category: '财务规划 · API', period: '2024年8月 — 2025年8月', role: '后端负责人 · 全栈工程师',
    summary: '面向个人用户的财务规划服务，根据收入、资产、支出、工作经历和退休假设，生成终身现金流、财务健康与社保分析报告。',
    architecture: 'Hono API 使用 Zod 校验新提交的财务资料，并将已保存档案转换为共享的 UserInput。终身现金流、财务健康和社保分析由独立服务计算，再由综合接口组合报告与年度轨迹。JWT 用于 API 身份认证；Drizzle 与 PostgreSQL 持久化用户档案，Node.js 和 Docker Compose 支持本地开发。',
    stack: ['TypeScript', 'Hono', 'Zod', 'Drizzle ORM', 'PostgreSQL', 'AWS'], caseStudy: 'utilitymax',
  },
  {
    slug: 'faisco-website-builder', title: '凡科建站', company: 'Faisco', category: '可视化建站', period: '2016.08–2020.03',
    summary: '一款自助建站产品，包含 PC 模板建站，以及从零开发的自适应模板编辑器。',
    architecture: '编辑体验结合拖拽交互、组合式页面模块、后台管理和通用组件库；同时参与旧版 jQuery 区域向 Vue 2 渐进迁移，并兼容旧版浏览器。',
    stack: ['JavaScript', 'jQuery', 'Vue 2'], url: 'https://jz.fkw.com/',
  },
  {
    slug: 'faisco-frontend-platform', title: '凡科前端中台与基础设施', company: 'Faisco', category: '前端基础设施', period: '2020.03–2022.09',
    summary: '公司级前端平台，覆盖包管理与交付、共享组件、跨端工具和开发者工具链。',
    architecture: '平台将私有 npm 仓库和 fnpm 工具链连接起来，支持自动构建、发包、版本归档和流水线通知。共享包涵盖 Vue 与 uni-app 组件、多端验证码和大文件上传 SDK、富文本编辑、拖拽和监控能力。',
    stack: ['JavaScript', 'Vue', 'uni-app', 'npm 工具链'],
  },
  {
    slug: 'faisco-visual-editor-engine', title: '可视化设计器引擎', company: 'Faisco', category: '编辑器引擎 · DSL', period: '2021.09–2022.09',
    summary: '一套可复用引擎，为多个业务产品提供页面可视化搭建和渲染能力。',
    architecture: '使用通用 DSL 描述页面组件并交由 Renderer 渲染；通过 JSON Schema 驱动 FormField 属性面板生成，ComponentEntry 注册按需加载的 UI 模块并向页面输出模块元信息。引擎支持 Vue 和 uni-app 实现。',
    stack: ['Vue', 'uni-app', 'JSON Schema', 'DSL'],
  },
  {
    slug: 'jiama-banquet-admin', title: '酒宴后台管理系统', company: 'Jiama', category: '业务管理系统', period: '2022.10–2023.05',
    summary: '面向宴会及酒店业务的 Web 后台管理系统。',
    architecture: '基于 Vue 的后台管理界面，使用 Ant Design 和 Vben 管理框架。',
    stack: ['Vue.js', 'Ant Design', 'Vben'],
  },
  {
    slug: 'jiama-driving-school-admin', title: '车驾后台管理系统', company: 'Jiama', category: '业务管理系统', period: '2022.10–2023.05',
    summary: '用于驾校学员记录和考试运营的 Web 后台管理系统。',
    architecture: '基于 Vue 的后台管理界面，使用 Ant Design 组件库和 Vben 管理框架承载学员记录及考试运营相关流程。',
    stack: ['Vue.js', 'Ant Design', 'Vben'],
  },
  {
    slug: 'yiruo-ai-chat', title: '翼若 AI Chat', company: 'Allaihub', category: 'AI · 聊天 · 前端应用', period: '2023年6月 — 2024年7月', role: '前端开发 · 多应用前端',
    summary: '浏览器端 AI 对话应用，包含流式会话、账户管理、设置和订阅流程。',
    architecture: 'allaihub.chat 仓库中三个可独立构建的 Next.js 前端应用之一。packages/web-bot 使用 Next.js 13 / React 18，包含聊天/免费体验、登录、设置、商城/支付、Markdown 消息渲染和会话状态模块。',
    stack: ['React 18', 'Next.js 13', 'TypeScript', 'Zustand', 'Ant Design', 'SSE'], caseStudy: 'yiruo',
  },
  {
    slug: 'yiruo-ai-search', title: '翼若 AI Search', company: 'Allaihub', category: 'AI · 搜索 · 前端应用', period: '2023年6月 — 2024年7月', role: '前端开发 · 多应用前端',
    summary: '对话式 AI 搜索应用，用户可以输入自然语言问题并查看整理后的回答与来源链接。',
    architecture: 'packages/web-search 是 allaihub.chat 中独立的 Next.js 14 / React 18 应用，包含搜索对话、Prompt 推荐、回答模式、来源展示、会话历史和共享客户端状态。',
    stack: ['React 18', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'Zustand', 'SWR', 'SSE'], caseStudy: 'yiruo',
  },
  {
    slug: 'yiruo-ai-painting', title: '翼若 AI 创作与工作流', company: 'Allaihub', category: 'AI · 创作工具 · 前端应用', period: '2023年6月 — 2024年7月', role: '前端开发 · 多应用前端',
    summary: '结合 ComfyUI 工作流发现和管理、在线绘图与轻量创作工具的 Web 应用。',
    architecture: 'packages/web-painting 是 allaihub.chat 中独立的 Next.js 14 / React 18 App Router 应用，包含工作流/模型发现、用户空间、ComfyUI、实时画布、文字/Logo/二维码创作、图像提取、资料和订阅页面。',
    stack: ['React 18', 'Next.js 14', 'TypeScript', 'TanStack Query', 'Tiptap', 'Leafer UI', 'Tailwind CSS'], caseStudy: 'yiruo',
  },
  {
    slug: 'munch', title: 'Munch', company: 'Signerlabs', category: '餐饮科技 · 数字菜单', period: '2024.08–2025.08',
    summary: '面向餐厅的数字菜单 SaaS，支持将 PDF/CSV 菜单资料整理为品牌化、可分享的顾客菜单。运营人员可以维护菜品、分类和筛选标签，配置顾客端展示体验，并查看顾客互动数据。',
    architecture: 'Munch 使用 Next.js App Router 构建为全栈应用，包含经过身份验证的餐厅管理工作区，以及每家餐厅独立的公开菜单页。编辑器预览与公开菜单共用同一个渲染器；Prisma 将餐厅、菜单、菜品、分类、筛选、反馈和互动数据持久化到 MySQL。',
    architectureDirectory: `munch/
├── amplify.yml                              # AWS Amplify 构建
├── prisma/
│   └── schema.prisma                        # MySQL 领域模型
└── src/
    ├── auth.ts                              # Auth.js providers 与 callbacks
    ├── app/
    │   ├── [publicUrl]/page.tsx             # 餐厅公开菜单
    │   ├── app/
    │   │   ├── editor/[restaurantId]/       # 工作区、外观、数据分析
    │   │   └── onboarding/page.tsx           # 订阅与初始化路由
    │   └── api/
    │       ├── restaurants/[restaurantId]/  # 菜单、上传、统计、设置 API
    │       ├── payment/                     # Stripe Checkout 校验
    │       └── webhooks/stripe/             # 订阅生命周期事件
    ├── components/
    │   ├── appearance/                      # 编辑器与实时预览
    │   ├── menu-renderer/                   # 公开菜单共用渲染器
    │   └── menu/upload-menu-dialog.tsx      # PDF/CSV 导入界面
    ├── hooks/
    │   ├── api/                             # API 客户端
    │   └── queries/                         # TanStack Query hooks
    └── lib/
        ├── ai/                              # 文件解析与 LLM 提取
        ├── prisma/repositories/             # 常用数据访问
        ├── services/s3-presigned.ts         # 直传授权
        ├── stats/                           # 互动事件统计
        └── stripe/                          # Checkout 与 Webhook`,
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'MySQL', 'TanStack Query', 'Auth.js', 'OpenAI', 'AWS S3', 'Stripe', 'Google Maps', 'Recharts'], url: 'https://munch.link/', featuredRank: 3,
  },
  {
    slug: 'twindly', title: 'Twindly', company: 'Signerlabs', category: 'AI · 社交 · 后端', period: '2024.08–2025.08',
    summary: '一款以 AI × 心理学为支撑的社交约会 iPhone 应用，主打契合度优先（compatibility-first）而非无休止刷卡，基于用户资料与行为信号生成 AI 契合度评分与深度匹配洞察报告，帮助用户找到真正合拍的人，并直接进入经过验证的真实线下见面（交友或恋爱）。',
    architecture: 'Python/FastAPI 服务端配合 Firebase 服务，负责资料 onboarding、核心匹配流程、Prompt 与 LLM 回复编排、AI 契合度推荐评分及配对后互动。',
    stack: ['Python', 'FastAPI', 'Firebase'], url: 'https://apps.apple.com/us/app/twindly/id6698895053',
  },
  {
    slug: 'sumrey', title: 'Sumrey', company: 'Signerlabs', category: '英语学习 · 产品官网', period: '2024.08–2025.08',
    summary: '面向英语阅读产品的双语官网，负责介绍产品体验并引导访客下载移动应用。',
    architecture: '工作范围限定在官网前端：使用 Next.js App Router 和 next-intl 实现中英文路由、可复用首页区块、产品演示、应用下载入口、FAQ 及政策页面。',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'next-intl', 'Framer Motion'],
  },
  {
    slug: 'yepi', title: '耶皮集集', company: 'Signerlabs', category: '创作者市场 · Monorepo', period: '2024.08–2025.08',
    summary: '面向创作者交易的平台，将创作者资料和发布内容连接到发现、沟通、下单、支付与卖家结算。',
    architecture: '基于 pnpm/Turborepo 的 monorepo，组合 Expo 移动端、Next.js 运营后台与 Web 应用、共享 tRPC API 和 Hono 服务端，并使用 Drizzle/PostgreSQL 与 AWS 部署组件。',
    stack: ['Expo', 'React Native', 'Next.js', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS CDK', 'AWS Lambda'],
  },
  {
    slug: 'ai-innox', title: 'AI Innox', company: 'Signerlabs', category: 'AI · 学习 · Web', period: '2024.08–2025.08',
    summary: '一款 AI 学习产品，包含产品官网和登录后的学生学习工作区，支持课程学习与主题练习。',
    architecture: 'Next.js 前端通过 App Router Route Groups 分离公开页面和学习工作区，组合课程概览、题目练习、AI Tutor 交互和升级引导，并对接已有认证及应用服务。',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NextUI', 'Ant Design', 'Firebase'],
  },
  {
    slug: 'robokok', title: 'Robokok', company: 'Signerlabs', category: '机器人 · 配送', period: '2024.08–2025.08',
    summary: '面向丹麦机器人厨房业务的顾客端点餐应用，覆盖菜单选择、结账和账户订单。',
    architecture: '本地化 Next.js App Router 前端按 Route Group 区分品牌首页和点餐/账户流程，使用 SWR 管理接口数据、Jotai 管理跨页面购物偏好，并集成 Firebase 客户端认证。',
    stack: ['Next.js', 'React', 'TypeScript', 'next-intl', 'SWR', 'Jotai', 'Firebase', 'Stripe.js', 'Tailwind CSS'],
  },
  {
    slug: 'artivex', title: 'Artivex', company: 'Signerlabs', category: '健康 · 产品官网', period: '2024.08–2025.08',
    summary: '健康与生活方式移动应用的产品官网，展示营养、运动和情绪健康相关功能。',
    architecture: 'Next.js App Router 落地页由品牌首屏、可配置功能区块、会员/下载 CTA 和 MDX 政策页面组成，结合响应式展示与动效素材介绍产品。',
    stack: ['Next.js', 'React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Lottie'], url: 'https://artivex.ai/',
  },
  {
    slug: 'seefood', title: 'SeeFood', company: 'Signerlabs', category: 'AI · 饮食记录 · 官网', period: '2024.08–2025.08',
    summary: 'AI 饮食记录与营养应用的双语官网，介绍食物/菜单扫描和营养报告能力。',
    architecture: '本地化 Next.js App Router 网站使用 next-intl 消息目录构建首页、功能演示、用户评价、FAQ、应用下载和政策页面，并提供按语言切换的 SEO metadata。',
    stack: ['Next.js', 'React', 'TypeScript', 'next-intl', 'Tailwind CSS', 'Framer Motion'], url: 'https://seefoodai.com/',
  },
  {
    slug: 'playable-creative-platform', title: 'Playable 素材创意平台', company: 'FunPlus', category: '创意工具 · 广告技术', period: '2025.10–2026.02',
    summary: '一站式 Playable 素材管理与编辑平台，支持十多个广告渠道。',
    architecture: '使用 React / Next.js 构建 Web 平台，支持素材在线编辑与管理，覆盖 AppLovin、Unity、Facebook、Google Ads、Moloco 等渠道。',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'],
  },
  {
    slug: 'web-playable-sdk', title: 'Web Playable SDK / Analysis', company: 'FunPlus', category: '广告技术 · Web SDK', period: '2025.10–2026.02',
    summary: '一套 TypeScript SDK 集成层，用于适配可玩广告体验中的广告网络要求。',
    architecture: '通过 TypeScript 与标准化 API 集成 MRAID、Google、Facebook、Vungle 等广告网络，为可玩广告提供跨平台接口。',
    stack: ['TypeScript', 'MRAID', 'Google Ads', 'Facebook', 'Vungle'],
  },
  {
    slug: 'cocos-playable-framework', title: 'Cocos Playable SDK / Framework', company: 'FunPlus', category: '游戏引擎 · 可玩广告', period: '2025.10–2026.02',
    summary: '基于 Cocos Creator 3.8.x 的可玩广告框架与组件。',
    architecture: '基于 Cocos Creator 3.8.x 与 TypeScript 开发 Playable SDK、框架、RPG 和可复用组件。',
    stack: ['Cocos Creator 3.8.x', 'TypeScript'],
  },
];

const companyOrderByLocale: Record<Locale, string[]> = {
  en: ['FunPlus', 'Signerlabs', 'Yiruo', 'Jiama', 'Faisco'],
  'zh-CN': ['FunPlus', 'Signerlabs', 'Allaihub', 'Jiama', 'Faisco'],
};

function orderProjectsByCompany(projects: ResumeProject[], locale: Locale): ResumeProject[] {
  const companyOrder = new Map(companyOrderByLocale[locale].map((company, index) => [company, index]));
  return [...projects].sort((a, b) =>
    (companyOrder.get(a.company) ?? Number.MAX_SAFE_INTEGER) -
    (companyOrder.get(b.company) ?? Number.MAX_SAFE_INTEGER),
  );
}

export const resumeProjectsByLocale: Record<Locale, ResumeProject[]> = {
  en: orderProjectsByCompany(en, 'en'),
  'zh-CN': orderProjectsByCompany(zh, 'zh-CN'),
};

export const featuredResumeProjectsByLocale: Record<Locale, ResumeProject[]> = {
  en: [...en].filter((project) => project.featuredRank).sort((a, b) => a.featuredRank! - b.featuredRank!),
  'zh-CN': [...zh].filter((project) => project.featuredRank).sort((a, b) => a.featuredRank! - b.featuredRank!),
};

export function getResumeProject(locale: Locale, slug: string): ResumeProject {
  const project = resumeProjectsByLocale[locale].find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown ${locale} resume project: ${slug}`);
  return project;
}
