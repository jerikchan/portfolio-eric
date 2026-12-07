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
    summary: 'An open-source desktop client that brings multiple language models into one application.',
    architecture: 'Electron desktop shell with a React interface. The repository contains an Electron application alongside Vite / React application code; the product supports local model workflows through Ollama.',
    stack: ['Electron', 'React', 'Ollama', 'shadcn/ui'], url: 'https://github.com/signerlabs/Klee', featuredRank: 1,
  },
  {
    slug: 'brushmo', title: 'Brushmo', company: 'Signerlabs', category: 'HEALTHCARE · MOBILE · API', period: '2024.08–2025.08',
    summary: 'A dental-practice management product spanning a mobile app and server-side workflows.',
    architecture: 'The repository is a full-stack monorepo: Expo / React Native mobile application, Hono API, shared TypeScript packages, tRPC contracts, Zod validation, Drizzle data access, and PostgreSQL. The resume also lists AWS Lambda deployment.',
    stack: ['React Native', 'Expo', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS Lambda'], url: 'https://brushmo.com/', featuredRank: 2,
  },
  {
    slug: 'utilitymax', title: 'UtilityMax', company: 'Signerlabs', category: 'FINANCIAL PLANNING · API', period: 'Aug 2024 — Aug 2025', role: 'Backend owner · Full-Stack Engineer',
    summary: 'A personal financial-planning service that turns income, assets, spending, work history, and retirement assumptions into lifetime cash-flow, financial-health, and social-security reports.',
    architecture: 'The Hono API validates submitted financial inputs with Zod and converts saved profiles into the shared UserInput model. Separate services calculate lifetime cash flow, financial health, and social security; a comprehensive route combines their reports and yearly trajectories. JWT protects API access, while Drizzle and PostgreSQL persist user profiles. Node.js and Docker Compose support local development.',
    stack: ['TypeScript', 'Hono', 'Zod', 'Drizzle ORM', 'PostgreSQL', 'AWS'], featuredRank: 3, caseStudy: 'utilitymax',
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
    architecture: 'Resume-level project outline: Vue-based admin interface built with Ant Design and the Vben admin framework. Repository-level feature details are not established in the project map.',
    stack: ['Vue.js', 'Ant Design', 'Vben'],
  },
  {
    slug: 'yiruo-ai-chat', title: 'Yiruo AI Chat', company: 'Yiruo', category: 'AI · CHAT · WEB', period: 'Jun 2023 — Jul 2024', role: 'Frontend Developer · Product team contribution',
    summary: 'A browser-based AI chatbot platform with conversation, account, settings, and payment experiences.',
    architecture: 'The allaihub.chat monorepo contains a Next.js 13 / React 18 web-bot app. Its route and component structure covers chat and free-chat experiences, login, settings, shop/payment flows, message rendering, markdown, navigation, and analytics.',
    stack: ['React', 'Next.js 13', 'Shadcn UI', 'Docker'], caseStudy: 'ai-chat',
  },
  {
    slug: 'yiruo-ai-painting', title: 'Yiruo AI Painting', company: 'Yiruo', category: 'AI · IMAGE GENERATION · WEB', period: 'Jun 2023 — Jul 2024', role: 'Frontend Developer · Product team contribution',
    summary: 'A web image-generation product for selecting models and workflows, editing inputs, and reviewing generated work.',
    architecture: 'The allaihub.chat monorepo contains a dedicated Next.js app with model and workflow discovery, an editor, realtime canvas, upload, user/profile and login interfaces, and generation history.',
    stack: ['React', 'Next.js', 'Shadcn UI', 'Docker'], caseStudy: 'ai-painting',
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
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'MySQL', 'TanStack Query', 'Auth.js', 'OpenAI', 'AWS S3', 'Stripe', 'Google Maps', 'Recharts'], url: 'https://munch.link/',
  },
  {
    slug: 'twindly', title: 'Twindly', company: 'Signerlabs', category: 'AI · SOCIAL · BACKEND', period: '2024.08–2025.08',
    summary: 'A dating-oriented social application with an AI-assisted conversation and matching backend.',
    architecture: 'The Python/FastAPI backend coordinates prompt and LLM responses, profile onboarding, swipe-based matching, and AI recommendation scoring, with Firebase services.',
    stack: ['Python', 'FastAPI', 'Firebase'],
  },
  {
    slug: 'sumrey', title: 'Sumrey', company: 'Signerlabs', category: 'AI · LEARNING · MOBILE', period: '2024.08–2025.08',
    summary: 'A mobile English-reading product designed to support learning through reading content.',
    architecture: 'A React Native / Expo mobile app paired with a TypeScript service stack using Hono, tRPC, Zod, React Query, Drizzle, PostgreSQL, and AWS.',
    stack: ['React Native', 'Expo', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS'],
  },
  {
    slug: 'yepi', title: 'Yepi (耶皮集集)', company: 'Signerlabs', category: 'CREATOR MARKETPLACE · MOBILE', period: '2024.08–2025.08',
    summary: 'A creator marketplace product with mobile, web, and backend components.',
    architecture: 'A full-stack monorepo with an Expo / React Native client and TypeScript API, using tRPC, Zod, React Query, Drizzle, PostgreSQL, and AWS Lambda.',
    stack: ['React Native', 'Expo', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS Lambda'],
  },
  {
    slug: 'ai-innox', title: 'AI Innox', company: 'Signerlabs', category: 'AI · QUESTION ANSWERING', period: '2024.08–2025.08',
    summary: 'A Hong Kong LLM question-and-answer product.',
    architecture: 'A React / Next.js web experience for a large-language-model question-and-answer product, using shadcn/ui and Docker.',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'],
  },
  {
    slug: 'robokok', title: 'Robokok', company: 'Signerlabs', category: 'ROBOTICS · DELIVERY', period: '2024.08–2025.08',
    summary: 'A Danish robot-kitchen delivery product with a web experience.',
    architecture: 'A Next.js web experience for a robot-kitchen delivery product, using React, shadcn/ui, and Docker.',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'],
  },
  {
    slug: 'artivex', title: 'Artivex', company: 'Signerlabs', category: 'AI · HEALTH · ADMIN', period: '2024.08–2025.08',
    summary: 'An administration frontend for an AI health-management application.',
    architecture: 'A React / Next.js administration frontend using shadcn/ui and Docker.',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'], url: 'https://artivex.ai/',
  },
  {
    slug: 'seefood', title: 'SeeFood', company: 'Signerlabs', category: 'AI · FOOD JOURNAL · ADMIN', period: '2024.08–2025.08',
    summary: 'An administration frontend for an AI food-journal application.',
    architecture: 'A React / Next.js administration frontend using shadcn/ui and Docker.',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'], url: 'https://seefoodai.com/',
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
    summary: '一款开源桌面客户端，将多种语言模型整合在同一个应用中。',
    architecture: '使用 Electron 承载 React 桌面界面。仓库包含 Electron 应用以及 Vite / React 应用代码；产品支持通过 Ollama 使用本地模型。',
    stack: ['Electron', 'React', 'Ollama', 'shadcn/ui'], url: 'https://github.com/signerlabs/Klee', featuredRank: 1,
  },
  {
    slug: 'brushmo', title: 'Brushmo', company: 'Signerlabs', category: '医疗 · 移动端 · API', period: '2024.08–2025.08',
    summary: '一款牙科诊所管理产品，覆盖移动应用和服务端工作流。',
    architecture: '代码仓库是全栈 monorepo：Expo / React Native 移动端、Hono API、共享 TypeScript 包、tRPC 契约、Zod 校验、Drizzle 数据访问和 PostgreSQL。简历还记录了 AWS Lambda 部署。',
    stack: ['React Native', 'Expo', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS Lambda'], url: 'https://brushmo.com/', featuredRank: 2,
  },
  {
    slug: 'utilitymax', title: '效度家', company: 'Signerlabs', category: '财务规划 · API', period: '2024年8月 — 2025年8月', role: '后端负责人 · 全栈工程师',
    summary: '面向个人用户的财务规划服务，根据收入、资产、支出、工作经历和退休假设，生成终身现金流、财务健康与社保分析报告。',
    architecture: 'Hono API 使用 Zod 校验新提交的财务资料，并将已保存档案转换为共享的 UserInput。终身现金流、财务健康和社保分析由独立服务计算，再由综合接口组合报告与年度轨迹。JWT 用于 API 身份认证；Drizzle 与 PostgreSQL 持久化用户档案，Node.js 和 Docker Compose 支持本地开发。',
    stack: ['TypeScript', 'Hono', 'Zod', 'Drizzle ORM', 'PostgreSQL', 'AWS'], featuredRank: 3, caseStudy: 'utilitymax',
  },
  {
    slug: 'faisco-website-builder', title: '凡科建站', company: '凡科', category: '可视化建站', period: '2016.08–2020.03',
    summary: '一款自助建站产品，包含 PC 模板建站，以及从零开发的自适应模板编辑器。',
    architecture: '编辑体验结合拖拽交互、组合式页面模块、后台管理和通用组件库；同时参与旧版 jQuery 区域向 Vue 2 渐进迁移，并兼容旧版浏览器。',
    stack: ['JavaScript', 'jQuery', 'Vue 2'], url: 'https://jz.fkw.com/',
  },
  {
    slug: 'faisco-frontend-platform', title: '凡科前端中台与基础设施', company: '凡科', category: '前端基础设施', period: '2020.03–2022.09',
    summary: '公司级前端平台，覆盖包管理与交付、共享组件、跨端工具和开发者工具链。',
    architecture: '平台将私有 npm 仓库和 fnpm 工具链连接起来，支持自动构建、发包、版本归档和流水线通知。共享包涵盖 Vue 与 uni-app 组件、多端验证码和大文件上传 SDK、富文本编辑、拖拽和监控能力。',
    stack: ['JavaScript', 'Vue', 'uni-app', 'npm 工具链'],
  },
  {
    slug: 'faisco-visual-editor-engine', title: '可视化设计器引擎', company: '凡科', category: '编辑器引擎 · DSL', period: '2021.09–2022.09',
    summary: '一套可复用引擎，为多个业务产品提供页面可视化搭建和渲染能力。',
    architecture: '使用通用 DSL 描述页面组件并交由 Renderer 渲染；通过 JSON Schema 驱动 FormField 属性面板生成，ComponentEntry 注册按需加载的 UI 模块并向页面输出模块元信息。引擎支持 Vue 和 uni-app 实现。',
    stack: ['Vue', 'uni-app', 'JSON Schema', 'DSL'],
  },
  {
    slug: 'jiama-banquet-admin', title: '酒宴后台管理系统', company: '加马科技', category: '业务管理系统', period: '2022.10–2023.05',
    summary: '面向宴会及酒店业务的 Web 后台管理系统。',
    architecture: '基于 Vue 的后台管理界面，使用 Ant Design 和 Vben 管理框架。',
    stack: ['Vue.js', 'Ant Design', 'Vben'],
  },
  {
    slug: 'jiama-driving-school-admin', title: '车驾后台管理系统', company: '加马科技', category: '业务管理系统', period: '2022.10–2023.05',
    summary: '用于驾校学员记录和考试运营的 Web 后台管理系统。',
    architecture: '简历级项目大纲：基于 Vue 的后台管理界面，使用 Ant Design 和 Vben 管理框架。项目对应仓库及更细的功能尚未在仓库映射资料中确认。',
    stack: ['Vue.js', 'Ant Design', 'Vben'],
  },
  {
    slug: 'yiruo-ai-chat', title: '翼若 AI Chat', company: '翼若', category: 'AI · 聊天 · Web', period: '2023年6月 — 2024年7月', role: '前端开发 · 产品团队成员',
    summary: '浏览器端 AI 聊天机器人平台，包含对话、账户、设置和付费体验。',
    architecture: 'allaihub.chat monorepo 中的 web-bot 应用使用 Next.js 13 / React 18。路由和组件覆盖聊天与免费体验、登录、设置、商城/支付、消息渲染、Markdown、导航和数据分析。',
    stack: ['React', 'Next.js 13', 'Shadcn UI', 'Docker'], caseStudy: 'ai-chat',
  },
  {
    slug: 'yiruo-ai-painting', title: '翼若 AI 智能绘画', company: '翼若', category: 'AI · 生图 · Web', period: '2023年6月 — 2024年7月', role: '前端开发 · 产品团队成员',
    summary: '一款 Web 生图产品，支持模型与工作流选择、输入编辑和生成内容查看。',
    architecture: 'allaihub.chat monorepo 中有独立的 Next.js 应用，包含模型与工作流发现、编辑器、实时画布、上传、用户资料和登录界面，以及生成历史。',
    stack: ['React', 'Next.js', 'Shadcn UI', 'Docker'], caseStudy: 'ai-painting',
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
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'MySQL', 'TanStack Query', 'Auth.js', 'OpenAI', 'AWS S3', 'Stripe', 'Google Maps', 'Recharts'], url: 'https://munch.link/',
  },
  {
    slug: 'twindly', title: 'Twindly', company: 'Signerlabs', category: 'AI · 社交 · 后端', period: '2024.08–2025.08',
    summary: '一款 AI 交友社交应用，服务端支持 AI 对话和匹配流程。',
    architecture: 'Python/FastAPI 服务编排 Prompt 与 LLM 回复，并实现资料 onboarding、刷卡匹配和 AI 推荐评分，配合 Firebase 服务。',
    stack: ['Python', 'FastAPI', 'Firebase'],
  },
  {
    slug: 'sumrey', title: 'Sumrey', company: 'Signerlabs', category: 'AI · 学习 · 移动端', period: '2024.08–2025.08',
    summary: '一款通过阅读内容辅助英语学习的移动应用。',
    architecture: 'React Native / Expo 移动应用配合 TypeScript 服务端技术栈，包括 Hono、tRPC、Zod、React Query、Drizzle、PostgreSQL 和 AWS。',
    stack: ['React Native', 'Expo', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS'],
  },
  {
    slug: 'yepi', title: 'Yepi（耶皮集集）', company: 'Signerlabs', category: '创作者市场 · 移动端', period: '2024.08–2025.08',
    summary: '一个由移动端、Web 端和后端组成的创作者交易平台。',
    architecture: '全栈 monorepo 包含 Expo / React Native 客户端与 TypeScript API，采用 tRPC、Zod、React Query、Drizzle、PostgreSQL 和 AWS Lambda。',
    stack: ['React Native', 'Expo', 'Hono', 'tRPC', 'Drizzle', 'PostgreSQL', 'AWS Lambda'],
  },
  {
    slug: 'ai-innox', title: 'AI Innox', company: 'Signerlabs', category: 'AI · 问答', period: '2024.08–2025.08',
    summary: '一款面向香港市场的大语言模型问答系统。',
    architecture: '面向大语言模型问答产品的 React / Next.js Web 体验，使用 shadcn/ui 和 Docker。',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'],
  },
  {
    slug: 'robokok', title: 'Robokok', company: 'Signerlabs', category: '机器人 · 配送', period: '2024.08–2025.08',
    summary: '一款来自丹麦的机器人厨房送餐产品，包含 Web 端体验。',
    architecture: '机器人厨房配送产品的 Next.js Web 体验，技术栈包括 React、shadcn/ui 和 Docker。',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'],
  },
  {
    slug: 'artivex', title: 'Artivex', company: 'Signerlabs', category: 'AI · 健康 · 管理端', period: '2024.08–2025.08',
    summary: '一款 AI 健康管理应用的管理端前端。',
    architecture: '使用 React / Next.js、shadcn/ui 和 Docker 构建 AI 健康管理应用的管理端前端。',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'], url: 'https://artivex.ai/',
  },
  {
    slug: 'seefood', title: 'SeeFood', company: 'Signerlabs', category: 'AI · 饮食记录 · 管理端', period: '2024.08–2025.08',
    summary: '一款 AI 美食记录应用的管理端前端。',
    architecture: '使用 React / Next.js、shadcn/ui 和 Docker 构建 AI 美食记录应用的管理端前端。',
    stack: ['React', 'Next.js', 'shadcn/ui', 'Docker'], url: 'https://seefoodai.com/',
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

export const resumeProjectsByLocale: Record<Locale, ResumeProject[]> = {
  en,
  'zh-CN': zh,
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
