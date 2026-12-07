import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type Slug = 'ai-innox' | 'artivex' | 'robokok' | 'seefood';
type Block = { title: string; detail: string; files: string };
type ProjectCopy = {
  experience: string; name: string; period: string; descriptionLabel: string; roleLabel: string;
  description: string; responsibilities: string[]; scopeTitle: string; scope: string;
  structureTitle: string; structureLead: string; structure: Block[];
  engineeringTitle: string; engineering: Block[]; boundary: string;
};

const copy: Record<Locale, Record<Slug, ProjectCopy>> = {
  'zh-CN': {
    'ai-innox': {
      experience: '项目经历', name: '项目名称', period: '项目时间', descriptionLabel: '项目描述', roleLabel: '主要职责与成果',
      description: '面向学生和教育场景的 AI 学习产品，提供课程学习、题目练习和学习辅助能力。',
      responsibilities: [
        '负责 Web 前端页面实现，覆盖产品官网、登录注册流程及登录后的学习工作区。',
        '搭建课程学习工作区与主题练习页面，将用户信息、学习时长、练习反馈和 AI Tutor 等模块组合为连续的学习体验。',
        '实现题目与学习内容交互、工作区布局及升级引导等界面，并对接现有认证和产品服务接口。',
      ],
      scopeTitle: '前端页面结构',
      scope: '工作聚焦前端产品体验和服务接入；账号、AI 生成与支付等服务端能力属于页面所调用的外部应用能力。',
      structureTitle: '官网与学习工作区',
      structureLead: '仓库通过 Route Groups 分开组织公开站点和登录后的学习空间。它们共享 Next.js 应用基础设施，但使用不同布局和交互密度。',
      structure: [
        { title: '产品官网', detail: '产品介绍、学习场景说明、注册/登录入口与静态内容页面。', files: 'src/app/(site)/page.tsx · (site)/about · articles' },
        { title: '学习工作区', detail: '课程概览组合学习时长、学习反馈、用户信息与 Tutor；按主题进入题目练习。', files: 'src/app/(workspace)/workspace/page.tsx · topic/[id]/page.tsx' },
        { title: '可复用交互模块', detail: '聊天输入与消息列表、题目布局、升级流程等作为独立组件组织。', files: 'src/app/(workspace)/components/Chatbot · Upgrade · topic/[id]/components' },
      ],
      engineeringTitle: '实现重点',
      engineering: [
        { title: '区分公开与登录后体验', detail: 'Route Group 将站点和 workspace 的布局、导航与访问体验分开，避免产品介绍页与学习操作页面共享不合适的页面框架。', files: 'src/app/(site)/layout.tsx · src/app/(workspace)/layout.tsx' },
        { title: '把学习场景拆成组合模块', detail: '课程工作区使用多个独立面板组合；题目页面由 QuestionLayout 组织题目内容和操作，便于按学习步骤扩展界面。', files: 'src/app/(workspace)/workspace/page.tsx · topic/[id]/components/question-layout.tsx' },
        { title: '前端对接认证与服务', detail: '官网开始使用按钮根据本地 token 状态进入 workspace 或登录页；支付意图通过应用 API 路由发起。前端负责状态和流程呈现，业务校验仍由服务端负责。', files: 'src/lib/auth.ts · src/app/(site)/page.tsx · src/app/api/create-payment-intent/route.ts' },
      ],
      boundary: '项目介绍仅覆盖 AI Innox Web 前端。仓库中存在的 API route、认证和支付代码用于应用服务衔接，不据此扩写为独立后端平台建设经历。',
    },
    artivex: {
      experience: '项目经历', name: '项目名称', period: '项目时间', descriptionLabel: '项目描述', roleLabel: '主要职责与成果',
      description: '面向健康与生活方式管理的移动产品官网，介绍营养计划、运动建议和情绪健康等产品体验。',
      responsibilities: [
        '负责 Artivex 产品官网前端页面，将产品价值、主要功能和 App 下载转化路径组织为完整的落地页。',
        '实现首屏品牌展示、功能分段介绍、会员方案和下载 CTA，配合插图与动效素材呈现移动端产品场景。',
        '完善隐私政策、使用条款和会员条款等内容页面及共享导航、页脚布局。',
      ],
      scopeTitle: '官网页面结构',
      scope: '工作范围是面向访客的产品官网前端，不包含移动应用、健康数据服务或推荐算法的实现。',
      structureTitle: '围绕产品理解与下载转化组织页面',
      structureLead: '首页按照“了解产品—理解主要能力—查看会员权益—前往应用商店”的顺序展开，政策说明作为独立内容页提供。',
      structure: [
        { title: '首屏介绍', detail: '通过品牌主张与 Lottie 动效建立产品第一印象。', files: 'src/components/Hero.jsx · src/images/featureAnimation.json' },
        { title: '功能说明', detail: '分段展示个性化营养、运动计划和情绪健康等应用场景。', files: 'src/components/Features.jsx · src/images/011.png · 012.png · 013.png' },
        { title: '会员与内容页', detail: '会员权益模块引导 App 下载；使用条款、隐私和会员政策由 MDX 页面承载。', files: 'src/components/Pricing.jsx · src/app/(main)/*/page.mdx' },
      ],
      engineeringTitle: '实现重点',
      engineering: [
        { title: '把功能信息变成可复用区块', detail: 'Features 组件通过配置数组统一管理标题、文案、配图和左右布局，便于保持多个功能介绍段落的视觉节奏。', files: 'src/components/Features.jsx' },
        { title: '让视觉素材服务于叙事', detail: '首屏动画与功能插图分别承担品牌印象和具体能力说明，响应式布局针对窄屏切换图片与文案的排列方式。', files: 'src/components/Hero.jsx · src/components/Features.jsx' },
        { title: '将下载作为清晰的转化出口', detail: '会员方案和页面 CTA 链接至 App Store，让产品介绍页的核心行动路径保持明确。', files: 'src/components/Pricing.jsx · src/components/Button.jsx' },
      ],
      boundary: '这里只介绍 Artivex 官网前端。官网中对营养、运动和情绪健康功能的介绍是产品表达，不代表这些移动端能力由该前端仓库实现。',
    },
    robokok: {
      experience: '项目经历', name: '项目名称', period: '项目时间', descriptionLabel: '项目描述', roleLabel: '主要职责与成果',
      description: '面向丹麦本地餐饮业务的机器人厨房与在线点餐产品，包含品牌首页、菜单选购、配送/自取及用户订单管理。',
      responsibilities: [
        '负责顾客端 Web 前端应用，覆盖产品首页、菜单浏览、购物车、结账、账户资料、会员和订单查询等主要页面。',
        '实现套餐与单品选择、口味筛选、规格和加料配置、优惠券、地址与配送时间选择等点餐交互。',
        '使用 SWR 管理接口读取和变更，结合 Jotai 管理跨页面的口味、优惠码、配送方式和时间选择状态，并接入 Firebase 登录状态。',
        '实现 Stripe Elements 结账表单与支付确认交互，连接应用支付接口完成顾客端支付流程。',
        '基于 next-intl 组织多语言路由和文案，并通过不同 Route Group 为品牌首页与下单流程应用不同主题布局。',
      ],
      scopeTitle: '顾客端应用结构',
      scope: '工作范围覆盖 Web 前端应用及其与既有认证、菜单、订单和支付服务的交互；服务端业务规则和餐厅运营系统不在此处展开。',
      structureTitle: '从发现菜单到完成订单',
      structureLead: 'Robokok 不只是静态官网：同一前端还承载真实的点餐和账户流程。路由按主题分组，业务页面通过 API 读取菜单、购物车和订单数据。',
      structure: [
        { title: '品牌与菜单首页', detail: '首页展示餐厅、套餐、免费选择、联系表单和品牌信息；套餐支持分类、口味筛选、收藏和加入购物车。', files: 'src/app/[locale]/(theme-dark)/page.tsx · src/components/home/' },
        { title: '点餐与结账', detail: '菜单定制支持规格、加料、去料和酱料选项；购物车汇总价格、优惠券、地址和可选配送时间。', files: 'src/app/[locale]/(theme-light)/cart · checkout · src/api/client.ts' },
        { title: '账户与订单', detail: '账户页面覆盖登录注册、地址簿、会员状态、订单列表和订单详情。', files: 'src/app/[locale]/(theme-light)/auth · profile · order' },
      ],
      engineeringTitle: '实现重点',
      engineering: [
        { title: '把点餐配置转换为订单参数', detail: '菜品详情维护规格、加料、去料与酱料选择；提交时将选项整理成服务接口要求的数据，再刷新购物车状态。', files: 'src/components/home/free-choice.tsx · src/components/pick-cart-item.tsx' },
        { title: '明确跨页面的订单状态', detail: 'Jotai 保存配送方式、选定时间、口味和优惠码；SWR 读取购物车和订单金额，并在变更后触发重新校验或更新。', files: 'src/shared/state.ts · src/shared/hooks.ts · src/api/client.ts' },
        { title: '按业务旅程组织页面', detail: 'locale 动态路由承载多语言；theme-dark 与 theme-light Route Group 分别提供品牌首页及交易流程的布局基底。', files: 'src/app/[locale]/(theme-dark) · (theme-light) · src/navigation.ts' },
      ],
      boundary: '文章描述的是顾客端 Web 前端和服务集成，包括 Stripe Elements 支付确认界面；支付意图创建和订单状态处理仍由应用服务端负责。',
    },
    seefood: {
      experience: '项目经历', name: '项目名称', period: '项目时间', descriptionLabel: '项目描述', roleLabel: '主要职责与成果',
      description: '面向饮食记录与营养分析的 AI 产品官网，介绍食物/菜单扫描、饮食偏好管理和营养报告等移动应用体验。',
      responsibilities: [
        '负责 SeeFood 双语产品官网前端，基于 Next.js App Router 和 next-intl 实现中文、英文页面与语言路由。',
        '搭建产品首页内容结构，呈现食物扫描、菜单识别、会员权益、用户评价和常见问题。',
        '实现 App Store 下载入口、视频/界面演示、SEO metadata、sitemap 和 robots 配置，完善官网从产品介绍到应用下载的链路。',
        '建设隐私政策、使用条款和会员条款等中英文内容页面。',
      ],
      scopeTitle: '官网页面结构',
      scope: '工作范围仅限于 SeeFood 产品官网前端。食物识别、营养分析、用户饮食记录和会员服务属于被介绍的移动应用能力。',
      structureTitle: '用一条页面路径介绍移动端价值',
      structureLead: '官网按产品主张、应用演示、功能说明、用户反馈和 FAQ 展开，并在多个位置提供应用下载入口；内容和 metadata 随语言路由切换。',
      structure: [
        { title: '产品首屏与演示', detail: '首屏说明 AI 饮食记录价值，结合 App Store 链接、手机界面演示和视频介绍。', files: 'src/components/Hero.tsx · AppDemo.tsx · VideoDemo.tsx' },
        { title: '功能与信任信息', detail: '使用产品界面示意介绍食物扫描、菜单识别和饮食计划，并以评论和 FAQ 补足用户决策信息。', files: 'src/components/PrimaryFeatures.tsx · Reviews.tsx · Faqs.tsx' },
        { title: '语言、SEO 与政策页', detail: 'locale 路由加载对应文案与 metadata；sitemap、robots 和政策内容构成官网发布所需的配套页面。', files: 'src/app/[locale]/layout.tsx · sitemap.ts · robots.ts · messages/' },
      ],
      engineeringTitle: '实现重点',
      engineering: [
        { title: '以消息字典驱动双语页面', detail: '页面组件通过 next-intl 获取各区块文案；共享组件可以根据 locale 展示一致结构，同时提供不同语言内容。', files: 'src/messages/zh.json · src/messages/en.json · src/i18n.ts' },
        { title: '复用响应式功能展示组件', detail: 'PrimaryFeatures 以 feature 配置组织说明文案、图标和界面屏幕，并为移动端与桌面端提供不同呈现布局。', files: 'src/components/PrimaryFeatures.tsx · AppScreen.tsx' },
        { title: '围绕下载转化布置 CTA', detail: '首屏、导航和页脚共享 App Store 入口；产品内容按从价值说明到功能验证、再到下载行动的顺序组织。', files: 'src/components/AppStoreLink.tsx · Header.tsx · Footer.tsx' },
      ],
      boundary: '本文仅介绍 SeeFood 官网。页面文案和演示所描述的食物识别及营养报告能力来自移动产品，不据此声称官网仓库实现了 AI 服务或管理后台。',
    },
  },
  en: {
    'ai-innox': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', descriptionLabel: 'Description', roleLabel: 'Responsibilities and outcomes',
      description: 'An AI learning product for students and education, with course learning, practice questions, and learning support.',
      responsibilities: [
        'Built the web frontend across the product website, sign-in/sign-up flows, and the authenticated learning workspace.',
        'Composed the course workspace from learning time, progress feedback, user information, and AI Tutor modules, with topic-based practice routes.',
        'Implemented question and study interactions, workspace layouts, and upgrade guidance while integrating the existing auth and product services.',
      ],
      scopeTitle: 'Frontend structure', scope: 'The work focuses on frontend product experience and service integration. Account, AI generation, and payment capabilities are services consumed by the UI.',
      structureTitle: 'Marketing site and learning workspace',
      structureLead: 'Route Groups separate the public site from the signed-in learning area. They share the Next.js application foundation but use different layouts and interaction density.',
      structure: [
        { title: 'Product website', detail: 'Product introduction, learning scenarios, sign-in/sign-up entry points, and static content pages.', files: 'src/app/(site)/page.tsx · (site)/about · articles' },
        { title: 'Learning workspace', detail: 'Course overview combines time spent, learning feedback, user details, and a tutor; topic routes lead to practice.', files: 'src/app/(workspace)/workspace/page.tsx · topic/[id]/page.tsx' },
        { title: 'Reusable interactions', detail: 'Chat input and message list, question layout, and upgrade flow are organized as separate components.', files: 'src/app/(workspace)/components/Chatbot · Upgrade · topic/[id]/components' },
      ],
      engineeringTitle: 'Implementation focus',
      engineering: [
        { title: 'Separate public and signed-in experiences', detail: 'Route Groups keep site and workspace layouts, navigation, and access experiences distinct instead of forcing unrelated pages into one frame.', files: 'src/app/(site)/layout.tsx · src/app/(workspace)/layout.tsx' },
        { title: 'Compose learning from focused modules', detail: 'The course workspace combines independent panels; QuestionLayout organizes question content and controls for the practice flow.', files: 'src/app/(workspace)/workspace/page.tsx · topic/[id]/components/question-layout.tsx' },
        { title: 'Integrate frontend with existing services', detail: 'The website start action routes to the workspace or sign-in page based on the local token. Payment intent creation goes through an application API route; business validation remains server-side.', files: 'src/lib/auth.ts · src/app/(site)/page.tsx · src/app/api/create-payment-intent/route.ts' },
      ],
      boundary: 'This case study covers the AI Innox web frontend. Existing API routes, authentication, and payment code are described as application integration points, not as a separate backend platform delivered by this frontend scope.',
    },
    artivex: {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', descriptionLabel: 'Description', roleLabel: 'Responsibilities and outcomes',
      description: 'A marketing website for a health and lifestyle product, presenting nutrition plans, workout guidance, and emotional wellness features.',
      responsibilities: [
        'Built the Artivex product website frontend, organizing product value, key features, and app-download conversion into a cohesive landing page.',
        'Implemented the brand hero, feature sections, membership offer, and download calls to action, using illustrations and motion assets to present mobile product scenarios.',
        'Completed privacy, terms-of-use, and membership-terms pages alongside shared navigation and footer layouts.',
      ],
      scopeTitle: 'Website structure', scope: 'The work covers the visitor-facing product website frontend, not the mobile app, health-data services, or recommendation algorithms.',
      structureTitle: 'A page flow from product understanding to download',
      structureLead: 'The homepage moves from product introduction to key capabilities, membership benefits, and the app-store action. Policy content is available on separate routes.',
      structure: [
        { title: 'Hero', detail: 'A brand message and Lottie animation establish the first impression.', files: 'src/components/Hero.jsx · src/images/featureAnimation.json' },
        { title: 'Feature stories', detail: 'Sections introduce personalized nutrition, workout plans, and emotional wellness scenarios.', files: 'src/components/Features.jsx · src/images/011.png · 012.png · 013.png' },
        { title: 'Membership and policies', detail: 'The membership section directs visitors to the App Store; MDX pages host terms, privacy, and membership policies.', files: 'src/components/Pricing.jsx · src/app/(main)/*/page.mdx' },
      ],
      engineeringTitle: 'Implementation focus',
      engineering: [
        { title: 'Reusable feature sections', detail: 'Features uses a data array for titles, descriptions, images, and alternating layouts, keeping the visual rhythm consistent across stories.', files: 'src/components/Features.jsx' },
        { title: 'Use visuals to support the narrative', detail: 'The hero animation establishes the brand while feature illustrations explain specific capabilities; responsive layouts reorder content for narrow screens.', files: 'src/components/Hero.jsx · src/components/Features.jsx' },
        { title: 'Keep the conversion action clear', detail: 'Membership content and page CTAs lead to the App Store, giving the product introduction a clear next step.', files: 'src/components/Pricing.jsx · src/components/Button.jsx' },
      ],
      boundary: 'This page describes the Artivex marketing frontend only. Product claims about nutrition, workouts, and emotional wellness do not mean those mobile capabilities were implemented in this website repository.',
    },
    robokok: {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', descriptionLabel: 'Description', roleLabel: 'Responsibilities and outcomes',
      description: 'A restaurant and robot-kitchen ordering product for Denmark, with a brand homepage, menu selection, delivery/pickup, and customer order management.',
      responsibilities: [
        'Built the customer-facing web application across the homepage, menu browsing, cart, checkout, account details, membership, and order history.',
        'Implemented meal and item selection, taste filters, size and add-on customization, coupons, address selection, and delivery time selection.',
        'Used SWR for API reads and mutations, Jotai for cross-page taste/coupon/delivery state, and integrated Firebase sign-in state.',
        'Implemented the Stripe Elements checkout form and payment confirmation interaction against the application payment API.',
        'Organized localized routes with next-intl and applied different theme layouts to the brand homepage and transaction flows through Route Groups.',
      ],
      scopeTitle: 'Customer application structure', scope: 'The scope covers the customer web frontend and its integration with existing auth, menu, order, and payment services. Server business rules and restaurant operations are outside this description.',
      structureTitle: 'From menu discovery to order completion',
      structureLead: 'Robokok is more than a static website: the same frontend supports ordering and account journeys. Routes are grouped by theme, while business pages fetch menu, cart, and order data through APIs.',
      structure: [
        { title: 'Brand and menu homepage', detail: 'The home page presents the restaurant, packages, free choices, contact form, and brand details. Packages support filters, likes, and add-to-cart.', files: 'src/app/[locale]/(theme-dark)/page.tsx · src/components/home/' },
        { title: 'Ordering and checkout', detail: 'Menu customization supports sizes, add/remove options, and sauces; cart summarizes price, coupon, address, and delivery time.', files: 'src/app/[locale]/(theme-light)/cart · checkout · src/api/client.ts' },
        { title: 'Account and orders', detail: 'Account flows include sign-in/up, address book, membership, order list, and order details.', files: 'src/app/[locale]/(theme-light)/auth · profile · order' },
      ],
      engineeringTitle: 'Implementation focus',
      engineering: [
        { title: 'Turn menu choices into order inputs', detail: 'Item details manage size, add/remove options, and sauces; submission maps those choices to the API payload and refreshes cart state.', files: 'src/components/home/free-choice.tsx · src/components/pick-cart-item.tsx' },
        { title: 'Make cross-page order state explicit', detail: 'Jotai stores delivery mode, selected time, taste, and coupon; SWR loads cart and totals and coordinates updates after mutations.', files: 'src/shared/state.ts · src/shared/hooks.ts · src/api/client.ts' },
        { title: 'Organize routes around customer journeys', detail: 'Dynamic locale routes support translations; theme-dark and theme-light Route Groups provide separate foundations for the brand homepage and transaction flows.', files: 'src/app/[locale]/(theme-dark) · (theme-light) · src/navigation.ts' },
      ],
      boundary: 'This article describes the customer web frontend and service integrations, including Stripe Elements payment confirmation. Payment intent creation and order-state processing remain server responsibilities.',
    },
    seefood: {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', descriptionLabel: 'Description', roleLabel: 'Responsibilities and outcomes',
      description: 'A marketing website for an AI food journal and nutrition product, introducing food/menu scanning, dietary preferences, and nutrition reports in its mobile app.',
      responsibilities: [
        'Built the bilingual SeeFood product website with Next.js App Router and next-intl for Chinese and English pages and locale routing.',
        'Created the homepage narrative for food scanning, menu recognition, membership benefits, user reviews, and FAQs.',
        'Implemented App Store download links, video/interface demos, SEO metadata, sitemap, and robots configuration to connect product discovery with app installation.',
        'Built Chinese and English privacy, terms-of-use, and membership-terms pages.',
      ],
      scopeTitle: 'Website structure', scope: 'The work covers the SeeFood product website frontend only. Food recognition, nutrition analysis, user food logs, and membership are mobile app capabilities presented by the site.',
      structureTitle: 'A website journey that explains the mobile product',
      structureLead: 'The site moves through the product promise, app demo, feature explanation, user feedback, and FAQs, with app-download links at key points. Content and metadata change with the locale route.',
      structure: [
        { title: 'Product hero and demo', detail: 'The hero explains the AI food-journal product and combines an App Store link with phone-screen and video demos.', files: 'src/components/Hero.tsx · AppDemo.tsx · VideoDemo.tsx' },
        { title: 'Features and trust content', detail: 'Product screens illustrate food scanning, menu recognition, and plans; reviews and FAQs help visitors evaluate the app.', files: 'src/components/PrimaryFeatures.tsx · Reviews.tsx · Faqs.tsx' },
        { title: 'Locale, SEO, and policy pages', detail: 'Locale routes load matching copy and metadata; sitemap, robots, and policy content support the published site.', files: 'src/app/[locale]/layout.tsx · sitemap.ts · robots.ts · messages/' },
      ],
      engineeringTitle: 'Implementation focus',
      engineering: [
        { title: 'Drive bilingual pages from message catalogs', detail: 'Components read section copy through next-intl, preserving the same page structure while rendering locale-specific content.', files: 'src/messages/zh.json · src/messages/en.json · src/i18n.ts' },
        { title: 'Reuse responsive feature presentations', detail: 'PrimaryFeatures organizes copy, icons, and screen mockups as feature data, with separate desktop and mobile presentations.', files: 'src/components/PrimaryFeatures.tsx · AppScreen.tsx' },
        { title: 'Place download actions along the journey', detail: 'The hero, navigation, and footer share App Store links, following the progression from value proposition to feature proof and installation.', files: 'src/components/AppStoreLink.tsx · Header.tsx · Footer.tsx' },
      ],
      boundary: 'This article covers the SeeFood website only. Food recognition and nutrition-report capabilities shown in copy and demos belong to the mobile product; the website repository does not establish ownership of AI services or an admin dashboard.',
    },
  },
};

function Panel({ item, accent = false }: { item: Block; accent?: boolean }) {
  return <article className={`min-w-0 rounded-xl border p-4 ${accent ? 'border-foreground/25 bg-surface' : 'border-border bg-background'}`}>
    <h3 className="m-0 text-sm font-semibold text-foreground">{item.title}</h3>
    <p className="mb-0 mt-2 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
    <code className="mt-3 block break-words rounded bg-surface-raised px-2 py-1 font-mono text-[10px] text-muted-foreground">{item.files}</code>
  </article>;
}

export function getFrontendProjectExperience(locale: Locale, slug: Slug) {
  const text = copy[locale][slug];
  return { description: text.description, responsibilities: text.responsibilities };
}

export default function FrontendProjectCaseStudy({ slug, locale }: { slug: Slug; locale: Locale }) {
  const text = copy[locale][slug];
  const project = getResumeProject(locale, slug);

  return <div className="not-prose space-y-8">
    <section aria-labelledby={`${slug}-experience-heading`} className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id={`${slug}-experience-heading`} className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{text.experience}</p>
      <dl className="grid gap-4 sm:grid-cols-[150px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{text.name}</dt><dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.period}</dt><dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.descriptionLabel}</dt><dd className="m-0 text-sm leading-relaxed text-muted-foreground">{text.description}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.roleLabel}</dt>
        <dd className="m-0"><ol className="m-0 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">{text.responsibilities.map(item => <li key={item}>{item}</li>)}</ol></dd>
      </dl>
    </section>

    <section className="space-y-3">
      <div><h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.structureTitle}</h2><p className="mb-0 mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{text.structureLead}</p></div>
      <div className="grid gap-3 md:grid-cols-3">{text.structure.map((item, index) => <Panel key={item.title} item={item} accent={index === 1} />)}</div>
    </section>

    <section className="space-y-3">
      <h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.engineeringTitle}</h2>
      <div className="grid gap-3 md:grid-cols-3">{text.engineering.map(item => <Panel key={item.title} item={item} />)}</div>
    </section>

    <aside className="rounded-xl border border-border bg-background p-4">
      <h2 className="mb-1 mt-0 text-sm font-semibold text-foreground">{text.scopeTitle}</h2>
      <p className="m-0 text-sm leading-relaxed text-muted-foreground">{text.scope}</p>
      <p className="mb-0 mt-3 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">{text.boundary}</p>
      <p className="mb-0 mt-3 font-mono text-[10px] text-muted-foreground">{project.stack.join(' · ')}</p>
    </aside>
  </div>;
}
