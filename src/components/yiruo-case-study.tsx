import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type Slug = 'yiruo-ai-chat' | 'yiruo-ai-search' | 'yiruo-ai-painting';
type Module = { title: string; detail: string; path: string };
type Copy = {
  experience: string; name: string; period: string; descriptionLabel: string; responsibilitiesLabel: string;
  description: string; responsibilities: string[]; appsTitle: string; appsLead: string; apps: Module[];
  appTitle: string; modules: Module[]; boundary: string;
};

const copy: Record<Locale, Record<Slug, Copy>> = {
  'zh-CN': {
    'yiruo-ai-chat': {
      experience: '项目经历', name: '项目名称', period: '项目时间', descriptionLabel: '项目描述', responsibilitiesLabel: '主要职责与成果',
      description: '翼若 AI 产品前端应用之一，提供 AI 对话、会话管理和账户付费等 Web 使用体验。',
      responsibilities: [
        '负责 AI Chat Web 前端应用的多个功能模块，涵盖聊天、免费体验、登录、设置、商城和支付等页面。',
        '完善流式对话体验和会话状态管理，支持消息渲染、历史会话操作及 Markdown、代码和数学内容展示。',
        '将认证、用户配置与支付相关界面接入既有服务接口，处理加载、错误和操作反馈等交互状态。',
      ],
      appsTitle: '单仓库中的前端应用',
      appsLead: '代码仓库按独立 package 管理多个可单独构建的前端应用，各应用有自己的 Next.js 配置和发布流程。AI Chat 对应 web-bot。',
      apps: [
        { title: 'AI Chat', detail: 'Next.js Pages Router · 对话、账户与订阅体验', path: 'packages/web-bot' },
        { title: 'AI Search', detail: 'Next.js Pages Router · 搜索式对话与来源展示', path: 'packages/web-search' },
        { title: 'AI 创作与工作流', detail: 'Next.js App Router · ComfyUI 工作流与在线创作工具', path: 'packages/web-painting' },
      ],
      appTitle: 'AI Chat 页面模块',
      modules: [
        { title: '聊天与免费体验', detail: '组织消息输入、流式响应、会话列表和历史对话操作。', path: 'packages/web-bot/src/pages/chat · free-chat · src/store/chat.ts' },
        { title: '内容呈现', detail: '统一处理 Markdown 消息与导出体验，支持代码、数学公式等富文本内容。', path: 'packages/web-bot/src/components/markdown.tsx · exporter.tsx' },
        { title: '账户与付费流程', detail: '登录、设置、商城和支付页面围绕用户账户状态串联。', path: 'packages/web-bot/src/pages/login · settings · shop · payment' },
      ],
      boundary: '项目职责聚焦于多个 Web 前端应用的功能开发及其服务接入；AI 模型服务、账户后端和支付处理不归入前端交付范围。',
    },
    'yiruo-ai-search': {
      experience: '项目经历', name: '项目名称', period: '项目时间', descriptionLabel: '项目描述', responsibilitiesLabel: '主要职责与成果',
      description: '翼若 AI 搜索 Web 应用，通过自然语言问题和 AI 对话帮助用户获取整理后的答案与来源信息。',
      responsibilities: [
        '负责 AI Search 独立 Web 前端应用的界面和交互，围绕搜索输入、推荐问题、对话结果和来源信息构建主要使用流程。',
        '实现创意、平衡、精准等对话模式选择，以及历史会话浏览、重命名和删除操作。',
        '使用共享聊天状态和请求 hooks 衔接流式搜索交互，并以 Markdown 组件展示回答内容。',
      ],
      appsTitle: '单仓库中的前端应用',
      appsLead: '代码仓库按独立 package 管理多个可单独构建的前端应用，各应用有自己的 Next.js 配置和发布流程。AI Search 对应 web-search。',
      apps: [
        { title: 'AI Chat', detail: 'Next.js Pages Router · 对话、账户与订阅体验', path: 'packages/web-bot' },
        { title: 'AI Search', detail: 'Next.js Pages Router · 搜索式对话与来源展示', path: 'packages/web-search' },
        { title: 'AI 创作与工作流', detail: 'Next.js App Router · ComfyUI 工作流与在线创作工具', path: 'packages/web-painting' },
      ],
      appTitle: 'AI Search 页面模块',
      modules: [
        { title: '搜索对话区', detail: '展示推荐 Prompt、语气模式、AI 回答和搜索来源，并提供复制等结果操作。', path: 'packages/web-search/src/pages/index.tsx · components/conversation.tsx' },
        { title: '会话侧栏', detail: '管理最近会话，支持切换、修改标题和删除，并维护当前对话选择状态。', path: 'packages/web-search/src/components/side-panel.tsx · store/chat.ts' },
        { title: '请求与状态', detail: '通过 conversation/chat hooks 发起检索式对话并更新页面状态。', path: 'packages/web-search/src/hooks/conversation.ts · hooks/chat.ts' },
      ],
      boundary: '项目职责聚焦于 AI Search Web 前端；搜索服务、模型编排和来源检索由应用服务提供，页面负责输入、状态呈现和结果交互。',
    },
    'yiruo-ai-painting': {
      experience: '项目经历', name: '项目名称', period: '项目时间', descriptionLabel: '项目描述', responsibilitiesLabel: '主要职责与成果',
      description: '翼若 AI 创作与工作流 Web 应用，提供 ComfyUI 工作流浏览和管理，以及在线绘图、实时画布等创作工具。',
      responsibilities: [
        '负责 AI 创作与工作流应用的多个前端页面，覆盖工作流列表、详情、模型发现与个人空间。',
        '实现在线绘图工具入口与创作界面，包括 ComfyUI、实时画布、文字/Logo/二维码创作和图像提取等页面。',
        '完善用户资料、工作流管理和订阅页面，并对接上传、工作流和用户相关接口。',
      ],
      appsTitle: '单仓库中的前端应用',
      appsLead: '代码仓库按独立 package 管理多个可单独构建的前端应用，各应用有自己的 Next.js 配置和发布流程。AI 创作与工作流对应 web-painting。',
      apps: [
        { title: 'AI Chat', detail: 'Next.js Pages Router · 对话、账户与订阅体验', path: 'packages/web-bot' },
        { title: 'AI Search', detail: 'Next.js Pages Router · 搜索式对话与来源展示', path: 'packages/web-search' },
        { title: 'AI 创作与工作流', detail: 'Next.js App Router · ComfyUI 工作流与在线创作工具', path: 'packages/web-painting' },
      ],
      appTitle: 'AI 创作与工作流模块',
      modules: [
        { title: '工作流平台', detail: '浏览工作流、模型与详情，并进入用户个人空间管理创作资源。', path: 'packages/web-painting/src/app/workflow/' },
        { title: '在线创作工具', detail: '按创作场景组织 ComfyUI、实时画布、文字、Logo、二维码和图像提取工具。', path: 'packages/web-painting/src/app/painting/' },
        { title: '用户与上传能力', detail: '串接登录状态、用户资料、资源上传和页面级创作状态。', path: 'packages/web-painting/src/hooks · api · lib' },
      ],
      boundary: '项目职责聚焦于 AI 绘图及工作流产品的 Web 前端；图像生成、ComfyUI 执行和模型推理由应用服务或运行环境承担。',
    },
  },
  en: {
    'yiruo-ai-chat': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', descriptionLabel: 'Description', responsibilitiesLabel: 'Responsibilities and outcomes',
      description: 'One of the Yiruo AI frontend applications, providing web experiences for AI chat, conversation management, accounts, and paid plans.',
      responsibilities: [
        'Owned multiple frontend areas of the AI Chat web application, including chat, free access, sign-in, settings, shop, and payment pages.',
        'Improved streaming conversation UX and client state management, including message rendering, conversation history actions, and Markdown/code/math content.',
        'Integrated account, user settings, and payment interfaces with existing services, handling loading, error, and action feedback states.',
      ],
      appsTitle: 'Frontend applications in one repository',
      appsLead: 'The repository keeps independently buildable applications in separate packages, each with its own Next.js configuration and release workflow. AI Chat maps to web-bot.',
      apps: [
        { title: 'AI Chat', detail: 'Next.js Pages Router · conversations, accounts, and subscriptions', path: 'packages/web-bot' },
        { title: 'AI Search', detail: 'Next.js Pages Router · conversational search and source display', path: 'packages/web-search' },
        { title: 'AI Creation and Workflows', detail: 'Next.js App Router · ComfyUI workflows and creation tools', path: 'packages/web-painting' },
      ],
      appTitle: 'AI Chat modules',
      modules: [
        { title: 'Chat and free access', detail: 'Coordinates message input, streaming responses, conversation lists, and history actions.', path: 'packages/web-bot/src/pages/chat · free-chat · src/store/chat.ts' },
        { title: 'Rich content rendering', detail: 'Renders Markdown messages and exports, including code and mathematical content.', path: 'packages/web-bot/src/components/markdown.tsx · exporter.tsx' },
        { title: 'Account and paid plans', detail: 'Sign-in, settings, shop, and payment pages follow the user account journey.', path: 'packages/web-bot/src/pages/login · settings · shop · payment' },
      ],
      boundary: 'The role focuses on frontend application features and service integration. Model services, account backend, and payment processing are outside the frontend delivery scope.',
    },
    'yiruo-ai-search': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', descriptionLabel: 'Description', responsibilitiesLabel: 'Responsibilities and outcomes',
      description: 'A Yiruo AI Search web application that helps users explore answers and source information through natural-language queries and AI conversation.',
      responsibilities: [
        'Owned the UI and interactions for the standalone AI Search web app, covering search input, prompt suggestions, conversation results, and source information.',
        'Implemented creative, balanced, and precise response modes, along with browsing, renaming, and deleting conversation history.',
        'Connected streaming search interactions through shared chat state and request hooks, and rendered responses with Markdown components.',
      ],
      appsTitle: 'Frontend applications in one repository',
      appsLead: 'The repository keeps independently buildable applications in separate packages, each with its own Next.js configuration and release workflow. AI Search maps to web-search.',
      apps: [
        { title: 'AI Chat', detail: 'Next.js Pages Router · conversations, accounts, and subscriptions', path: 'packages/web-bot' },
        { title: 'AI Search', detail: 'Next.js Pages Router · conversational search and source display', path: 'packages/web-search' },
        { title: 'AI Creation and Workflows', detail: 'Next.js App Router · ComfyUI workflows and creation tools', path: 'packages/web-painting' },
      ],
      appTitle: 'AI Search modules',
      modules: [
        { title: 'Search conversation', detail: 'Presents prompt suggestions, response modes, AI answers, sources, and result actions such as copy.', path: 'packages/web-search/src/pages/index.tsx · components/conversation.tsx' },
        { title: 'Conversation sidebar', detail: 'Supports recent conversation selection, title editing, and deletion while maintaining the active conversation.', path: 'packages/web-search/src/components/side-panel.tsx · store/chat.ts' },
        { title: 'Requests and state', detail: 'Conversation and chat hooks start search-oriented sessions and update client state.', path: 'packages/web-search/src/hooks/conversation.ts · hooks/chat.ts' },
      ],
      boundary: 'The role focuses on the AI Search web frontend. Search services, model orchestration, and source retrieval are provided by application services; the UI handles input, state, and result interactions.',
    },
    'yiruo-ai-painting': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', descriptionLabel: 'Description', responsibilitiesLabel: 'Responsibilities and outcomes',
      description: 'A Yiruo AI creation and workflow web application with ComfyUI workflow discovery and management, online painting, and a real-time canvas.',
      responsibilities: [
        'Owned multiple frontend pages for the AI creation and workflow app, including workflow listings, details, model discovery, and personal spaces.',
        'Built creation-tool entry points and interfaces for ComfyUI, real-time canvas, text/logo/QR creation, and image extraction.',
        'Implemented profile, workflow-management, and subscription pages and integrated upload, workflow, and user APIs.',
      ],
      appsTitle: 'Frontend applications in one repository',
      appsLead: 'The repository keeps independently buildable applications in separate packages, each with its own Next.js configuration and release workflow. AI Creation and Workflows maps to web-painting.',
      apps: [
        { title: 'AI Chat', detail: 'Next.js Pages Router · conversations, accounts, and subscriptions', path: 'packages/web-bot' },
        { title: 'AI Search', detail: 'Next.js Pages Router · conversational search and source display', path: 'packages/web-search' },
        { title: 'AI Creation and Workflows', detail: 'Next.js App Router · ComfyUI workflows and creation tools', path: 'packages/web-painting' },
      ],
      appTitle: 'AI creation and workflow modules',
      modules: [
        { title: 'Workflow platform', detail: 'Browses workflows, models, and details, with personal spaces for managing creator resources.', path: 'packages/web-painting/src/app/workflow/' },
        { title: 'Online creation tools', detail: 'Groups ComfyUI, real-time canvas, text, logo, QR-code, and image-extraction tools by creation task.', path: 'packages/web-painting/src/app/painting/' },
        { title: 'User and upload capabilities', detail: 'Connects sign-in state, user profiles, asset uploads, and page-level creation state.', path: 'packages/web-painting/src/hooks · api · lib' },
      ],
      boundary: 'The role focuses on the AI painting and workflow web frontend. Image generation, ComfyUI execution, and model inference are handled by application services or runtime environments.',
    },
  },
};

function Tile({ item, accent = false }: { item: Module; accent?: boolean }) {
  return <article className={`min-w-0 rounded-xl border p-4 ${accent ? 'border-foreground/25 bg-surface' : 'border-border bg-background'}`}>
    <h3 className="m-0 text-sm font-semibold text-foreground">{item.title}</h3>
    <p className="mb-0 mt-2 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
    <code className="mt-3 block break-words rounded bg-surface-raised px-2 py-1 font-mono text-[10px] text-muted-foreground">{item.path}</code>
  </article>;
}

export function getYiruoProjectExperience(locale: Locale, slug: Slug) {
  const text = copy[locale][slug];
  return { description: text.description, responsibilities: text.responsibilities };
}

export default function YiruoCaseStudy({ slug, locale }: { slug: Slug; locale: Locale }) {
  const text = copy[locale][slug];
  const project = getResumeProject(locale, slug);

  return <div className="not-prose space-y-8">
    <section aria-labelledby={`${slug}-experience-heading`} className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id={`${slug}-experience-heading`} className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{text.experience}</p>
      <dl className="grid gap-4 sm:grid-cols-[150px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{text.name}</dt><dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.period}</dt><dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.descriptionLabel}</dt><dd className="m-0 text-sm leading-relaxed text-muted-foreground">{text.description}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.responsibilitiesLabel}</dt>
        <dd className="m-0"><ol className="m-0 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">{text.responsibilities.map(item => <li key={item}>{item}</li>)}</ol></dd>
      </dl>
    </section>

    <section className="space-y-3">
      <div><h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.appsTitle}</h2><p className="mb-0 mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{text.appsLead}</p></div>
      <div className="grid gap-3 md:grid-cols-3">{text.apps.map((item) => <Tile key={item.title} item={item} accent={item.path.includes(slug.replace('yiruo-ai-', 'web-'))} />)}</div>
    </section>

    <section className="space-y-3">
      <h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.appTitle}</h2>
      <div className="grid gap-3 md:grid-cols-3">{text.modules.map(item => <Tile key={item.title} item={item} />)}</div>
    </section>

    <aside className="rounded-xl border border-border bg-background p-4">
      <p className="m-0 text-sm leading-relaxed text-muted-foreground">{text.boundary}</p>
      <p className="mb-0 mt-3 border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">{project.stack.join(' · ')}</p>
    </aside>
  </div>;
}
