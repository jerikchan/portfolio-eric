import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type NodeInfo = { title: string; text: string; code?: string };
type Copy = {
  experience: string;
  name: string;
  period: string;
  descriptionLabel: string;
  responsibilitiesLabel: string;
  description: string;
  responsibilities: string[];
  architecture: string;
  architectureIntro: string;
  renderer: NodeInfo;
  modelRouting: NodeInfo;
  local: NodeInfo;
  cloud: NodeInfo;
  electron: NodeInfo;
  data: NodeInfo;
  designTitle: string;
  design: { title: string; text: string }[];
  boundaryTitle: string;
  boundary: string;
  files: string;
};

const copyByLocale: Record<Locale, Copy> = {
  'zh-CN': {
    experience: '项目经历',
    name: '项目名称',
    period: '项目时间',
    descriptionLabel: '项目描述',
    responsibilitiesLabel: '主要职责与成果',
    description: '一款基于 Electron 的 AI 桌面客户端，统一管理云端、自定义和本地模型提供方，并提供对话、知识库、笔记与模型管理能力。',
    responsibilities: [
      '建设 Electron + React 桌面应用，将页面交互、模型与对话服务、系统级文件和进程能力拆分到 Renderer、服务层与 Main Process。',
      '实现统一的模型与提供方选择流程，覆盖云端模型、自定义 API、本地 Ollama、导入模型及 Klee 管理的本地运行内核，并把模型配置绑定到会话。',
      '完善流式对话、知识库和笔记工作流，以及本地模型/内核下载、进度反馈、进程管理和桌面端自动更新。',
    ],
    architecture: '桌面端如何编排多种模型与系统能力',
    architectureIntro: 'React Renderer 负责产品界面与业务编排；会话配置决定使用本地或云端模型。Electron Main Process 通过受控 IPC 承担文件、下载、内核和更新等桌面职责。',
    renderer: { title: 'React Renderer', text: '对话、模型选择、知识库、笔记、订阅与设置页面。', code: 'src/pages/ · src/components/ · src/hooks/' },
    modelRouting: { title: '会话与 Provider 配置', text: '按私有/云端模式加载可用 Provider；会话保存模型、提供方、模型路径和模式。', code: 'hooks/use-conversation.ts · hooks/use-llm.ts' },
    local: { title: '本地模型路径', text: '选择 Klee 管理的模型、Ollama 模型，或从本地文件导入模型。', code: 'use-klee-llm · use-ollama · Electron IPC' },
    cloud: { title: '云端模型路径', text: '从 Supabase 获取云模型目录，也可维护自定义 Provider 和模型连接。', code: 'services/cloud-providers.ts · services/custom-providers.ts' },
    electron: { title: 'Electron Main Process', text: 'Preload 暴露有限 IPC；主进程负责文件选择、模型和内核下载/解压、进程生命周期及应用更新。', code: 'electron/preload/ · electron/main/ipc/ · electron/main/kernel/' },
    data: { title: '对话与个人资料服务', text: '对话以 SSE 接收流式结果；账号与模型目录走 Supabase，笔记和知识库通过应用服务 API 管理。', code: 'services/chat.ts · services/notes.ts · services/knowledge.ts' },
    designTitle: '关键设计取舍',
    design: [
      { title: '把 Provider 当作会话配置', text: 'Provider、模型、模型路径和运行模式随会话保存，模型切换后仍能恢复该会话自己的配置。' },
      { title: '把系统能力留在主进程', text: 'Renderer 经 Preload 暴露的 IPC 请求文件与进程操作；内核下载、解压和更新逻辑集中在 Electron Main Process。' },
      { title: '本地与在线能力并存', text: '本地模型用于私有模式，云端与自定义 Provider 提供另一条调用路径；账号、模型目录和部分服务仍依赖网络。' },
    ],
    boundaryTitle: '实现边界',
    boundary: '仓库包含桌面端与内核下载、更新、启动管理代码；本地推理内核作为单独发布的程序包获取，不在这个 React/Electron 仓库内实现。云端聊天和 Supabase 服务则通过网络请求访问。',
    files: '代码索引：src/hooks/use-conversation.ts · src/hooks/use-llm.ts · src/services/chat.ts · electron/preload/index.ts · electron/main/ipc/index.ts · electron/main/kernel/updater.ts',
  },
  en: {
    experience: 'PROJECT EXPERIENCE',
    name: 'Project',
    period: 'Period',
    descriptionLabel: 'Description',
    responsibilitiesLabel: 'Responsibilities and outcomes',
    description: 'An Electron desktop AI client that brings cloud, custom, and local model providers into one workspace for chat, knowledge, notes, and model management.',
    responsibilities: [
      'Built the Electron and React desktop application, separating interface and model orchestration from operating-system file and process capabilities.',
      'Implemented a unified provider and model selection flow across cloud models, custom APIs, Ollama, imported local models, and the Klee-managed local runtime, with settings persisted per conversation.',
      'Developed streaming chat, knowledge and notes workflows, and desktop lifecycle support for local model/kernel downloads, progress events, process management, and application updates.',
    ],
    architecture: 'How the desktop app coordinates providers and system capabilities',
    architectureIntro: 'The React Renderer owns product UI and orchestration; conversation settings select a local or cloud model path. Electron Main Process handles desktop responsibilities such as files, downloads, the local runtime, and updates through controlled IPC.',
    renderer: { title: 'React Renderer', text: 'Chat, model selection, knowledge, notes, subscription, and settings screens.', code: 'src/pages/ · src/components/ · src/hooks/' },
    modelRouting: { title: 'Conversation and provider config', text: 'Loads providers by private/cloud mode; each conversation stores its model, provider, model path, and mode.', code: 'hooks/use-conversation.ts · hooks/use-llm.ts' },
    local: { title: 'Local model path', text: 'Selects a Klee-managed model, an Ollama model, or a model imported from a local file.', code: 'use-klee-llm · use-ollama · Electron IPC' },
    cloud: { title: 'Cloud model path', text: 'Fetches the cloud model catalog through Supabase and supports user-managed providers and model connections.', code: 'services/cloud-providers.ts · services/custom-providers.ts' },
    electron: { title: 'Electron Main Process', text: 'Preload exposes a limited IPC surface; main handles file dialogs, model/kernel download and extraction, process lifecycle, and app updates.', code: 'electron/preload/ · electron/main/ipc/ · electron/main/kernel/' },
    data: { title: 'Conversation and user services', text: 'Chat streams results over SSE; Supabase serves accounts and the model catalog, while app APIs manage notes and knowledge.', code: 'services/chat.ts · services/notes.ts · services/knowledge.ts' },
    designTitle: 'Key design choices',
    design: [
      { title: 'Treat providers as conversation state', text: 'Provider, model, model path, and runtime mode are saved with each conversation, so switching chats restores the right configuration.' },
      { title: 'Keep system access in the main process', text: 'The Renderer requests file and process operations through the Preload IPC surface; kernel download, extraction, and updates live in Electron Main Process.' },
      { title: 'Support local and online paths', text: 'Local models provide a private mode, while cloud and custom providers offer a separate route. Accounts, model catalogs, and some services still require network access.' },
    ],
    boundaryTitle: 'Implementation boundary',
    boundary: 'The repository contains the desktop app plus local-runtime download, update, and process management. The inference kernel is fetched as a separately released program and is not implemented in this React/Electron repository. Cloud chat and Supabase services are accessed over the network.',
    files: 'Code map: src/hooks/use-conversation.ts · src/hooks/use-llm.ts · src/services/chat.ts · electron/preload/index.ts · electron/main/ipc/index.ts · electron/main/kernel/updater.ts',
  },
};

function Node({ item, accent = false }: { item: NodeInfo; accent?: boolean }) {
  return <div className={`min-w-0 rounded-xl border p-3 ${accent ? 'border-foreground/30 bg-surface' : 'border-border bg-background'}`}>
    <h3 className="m-0 text-xs font-semibold text-foreground">{item.title}</h3>
    <p className="mb-0 mt-1 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
    {item.code && <code className="mt-2 block break-words rounded bg-surface-raised px-2 py-1 font-mono text-[10px] text-muted-foreground">{item.code}</code>}
  </div>;
}

export function getKleeProjectExperience(locale: Locale) {
  const copy = copyByLocale[locale];
  return { description: copy.description, responsibilities: copy.responsibilities };
}

export default function KleeCaseStudy({ locale }: { locale: Locale }) {
  const copy = copyByLocale[locale];
  const project = getResumeProject(locale, 'klee');
  return <div className="not-prose space-y-10">
    <section aria-labelledby="klee-experience-heading" className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id="klee-experience-heading" className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{copy.experience}</p>
      <dl className="grid gap-4 sm:grid-cols-[140px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{copy.name}</dt><dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.period}</dt><dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.descriptionLabel}</dt><dd className="m-0 text-sm leading-relaxed text-muted-foreground">{copy.description}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.responsibilitiesLabel}</dt>
        <dd className="m-0"><ol className="m-0 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground">{copy.responsibilities.map(item => <li key={item}>{item}</li>)}</ol></dd>
      </dl>
    </section>

    <section aria-labelledby="klee-architecture-heading">
      <h2 id="klee-architecture-heading" className="m-0 text-xl font-semibold tracking-tight text-foreground">{copy.architecture}</h2>
      <p className="mb-0 mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{copy.architectureIntro}</p>
      <figure className="my-5 rounded-2xl border border-border bg-surface p-4 sm:p-5">
        <Node item={copy.renderer} />
        <div aria-hidden="true" className="py-2 text-center font-mono text-muted-foreground">↓</div>
        <Node item={copy.modelRouting} accent />
        <div className="my-2 grid gap-2 md:grid-cols-2"><Node item={copy.local} /><Node item={copy.cloud} /></div>
        <div className="my-2 grid gap-2 md:grid-cols-2"><Node item={copy.electron} /><Node item={copy.data} /></div>
      </figure>
    </section>

    <section aria-labelledby="klee-design-heading" className="space-y-4">
      <h2 id="klee-design-heading" className="m-0 text-xl font-semibold tracking-tight text-foreground">{copy.designTitle}</h2>
      <div className="grid gap-3 md:grid-cols-3">{copy.design.map((item, index) => <article key={item.title} className="rounded-xl border border-border bg-background p-4">
        <span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span><h3 className="mb-2 mt-2 text-sm font-semibold text-foreground">{item.title}</h3><p className="m-0 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
      </article>)}</div>
    </section>

    <aside className="rounded-xl border border-border bg-surface p-4 sm:p-5">
      <h2 className="mb-2 mt-0 text-sm font-semibold text-foreground">{copy.boundaryTitle}</h2>
      <p className="m-0 text-sm leading-relaxed text-muted-foreground">{copy.boundary}</p>
      <p className="mb-0 mt-3 border-t border-border pt-3 font-mono text-[10px] leading-relaxed text-muted-foreground">{copy.files}</p>
    </aside>
  </div>;
}
