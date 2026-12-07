import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type Slug = 'faisco-website-builder' | 'faisco-frontend-platform' | 'faisco-visual-editor-engine';
type Copy = {
  experience: string; name: string; period: string; description: string; responsibilities: string;
  items: string[]; architecture: string; implementation: string;
};

const copy: Record<Locale, Record<Slug, Copy>> = {
  'zh-CN': {
    'faisco-website-builder': {
      experience: '项目经历', name: '项目名称', period: '项目时间', description: '项目描述', responsibilities: '主要职责与成果',
      items: [
        '参与 PC 模板建站和自适应模板编辑器建设，围绕用户选择模板、编辑页面到发布站点的流程完善前端体验。',
        '实现拖拽式页面编辑和组合式页面模块，配合后台管理能力及共享组件支撑模板内容配置。',
        '参与旧版 jQuery 页面向 Vue 2 渐进迁移，在逐步演进技术栈的同时兼容存量页面和旧版浏览器。',
      ],
      architecture: '实现方式',
      implementation: '产品包含 PC 模板建站和自适应模板编辑器。编辑器以页面模块组合内容，通过拖拽交互完成编排；同时维护后台管理与共享组件，并对旧版 jQuery 区域逐步迁移至 Vue 2。',
    },
    'faisco-frontend-platform': {
      experience: '项目经历', name: '项目名称', period: '项目时间', description: '项目描述', responsibilities: '主要职责与成果',
      items: [
        '参与公司级前端平台建设，串联私有 npm 仓库与 fnpm 工具，支持团队共享和交付前端能力。',
        '完善包的自动构建、发布、版本归档和流水线通知流程，减少业务项目重复处理依赖交付的工作。',
        '建设并维护 Vue、uni-app 共享组件及验证码、大文件上传、富文本、拖拽和监控等通用能力。',
      ],
      architecture: '实现方式',
      implementation: '平台由包管理与交付工具链、共享组件和跨端 SDK 构成。fnpm 对接私有 npm 仓库，自动化流程覆盖构建、发包、版本归档和通知；共享包面向 Vue 与 uni-app 等业务项目复用。',
    },
    'faisco-visual-editor-engine': {
      experience: '项目经历', name: '项目名称', period: '项目时间', description: '项目描述', responsibilities: '主要职责与成果',
      items: [
        '参与抽象可复用的可视化设计器引擎，为多个业务产品提供页面搭建和渲染能力。',
        '使用通用 DSL 描述页面组件与配置，并由 Renderer 读取描述完成页面渲染。',
        '基于 JSON Schema 生成属性编辑表单，通过 ComponentEntry 注册按需加载的组件并向宿主页面提供模块元信息，支持 Vue 与 uni-app 实现。',
      ],
      architecture: '实现方式',
      implementation: '引擎将页面描述、编辑配置和组件渲染拆成可组合的契约：DSL 描述页面结构，JSON Schema 驱动属性表单，ComponentEntry 管理组件注册和元信息，Renderer 根据描述输出页面。',
    },
  },
  en: {
    'faisco-website-builder': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', description: 'Description', responsibilities: 'Responsibilities and outcomes',
      items: [
        'Contributed to both the PC template website builder and a responsive template editor, covering the frontend journey from template selection and page editing to publishing.',
        'Implemented drag-and-drop page editing and composable page modules, supported by admin tools and shared components for template configuration.',
        'Helped migrate legacy jQuery areas to Vue 2 incrementally while maintaining existing pages and older-browser compatibility.',
      ],
      architecture: 'Implementation',
      implementation: 'The product included a PC template builder and a responsive editor. The editor composed pages from modules and arranged them through drag-and-drop interactions, alongside admin tools and shared components. Legacy jQuery areas were migrated to Vue 2 progressively.',
    },
    'faisco-frontend-platform': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', description: 'Description', responsibilities: 'Responsibilities and outcomes',
      items: [
        'Contributed to a company-wide frontend platform connecting the private npm registry with fnpm tooling for shared package delivery.',
        'Improved automated package build, publish, version archival, and pipeline notification workflows to reduce repetitive dependency-release work for product teams.',
        'Built and maintained shared Vue and uni-app components and common capabilities for captcha, large-file uploads, rich-text editing, drag-and-drop, and monitoring.',
      ],
      architecture: 'Implementation',
      implementation: 'The platform combined package management and delivery tooling, shared components, and cross-platform SDKs. fnpm connected to the private npm registry; automation covered build, publish, version archival, and notifications, while shared packages served Vue and uni-app projects.',
    },
    'faisco-visual-editor-engine': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', description: 'Description', responsibilities: 'Responsibilities and outcomes',
      items: [
        'Contributed to a reusable visual-editor engine that provided page composition and rendering capabilities to multiple products.',
        'Used a shared DSL to describe page components and configuration, with a Renderer responsible for producing the resulting page.',
        'Used JSON Schema to generate property forms and ComponentEntry to register on-demand modules and expose metadata to host pages, supporting Vue and uni-app implementations.',
      ],
      architecture: 'Implementation',
      implementation: 'The engine separated page description, editor configuration, and component rendering into reusable contracts: DSL described page structure, JSON Schema drove property forms, ComponentEntry managed component registration and metadata, and Renderer produced the page from its description.',
    },
  },
};

export function getFaiscoProjectExperience(locale: Locale, slug: Slug) {
  const text = copy[locale][slug];
  const project = getResumeProject(locale, slug);
  return { description: project.summary, responsibilities: text.items };
}

export default function FaiscoCaseStudy({ slug, locale }: { slug: Slug; locale: Locale }) {
  const text = copy[locale][slug];
  const project = getResumeProject(locale, slug);

  return <div className="not-prose space-y-7">
    <section aria-labelledby={`${slug}-experience-heading`} className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id={`${slug}-experience-heading`} className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{text.experience}</p>
      <dl className="grid gap-4 sm:grid-cols-[150px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{text.name}</dt><dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.period}</dt><dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.description}</dt><dd className="m-0 text-sm leading-relaxed text-muted-foreground">{project.summary}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.responsibilities}</dt>
        <dd className="m-0"><ol className="m-0 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">{text.items.map(item => <li key={item}>{item}</li>)}</ol></dd>
      </dl>
    </section>
    <section className="rounded-xl border border-border bg-background p-5">
      <h2 className="mb-2 mt-0 text-base font-semibold text-foreground">{text.architecture}</h2>
      <p className="m-0 text-sm leading-relaxed text-muted-foreground">{text.implementation}</p>
      <p className="mb-0 mt-3 border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">{project.stack.join(' · ')}</p>
    </section>
  </div>;
}
