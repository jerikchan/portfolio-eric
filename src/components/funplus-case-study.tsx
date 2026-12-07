import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type Slug = 'playable-creative-platform' | 'web-playable-sdk' | 'cocos-playable-framework';
type Copy = {
  experience: string; name: string; period: string; description: string; responsibilities: string;
  items: string[]; architecture: string; implementation: string;
};

const copy: Record<Locale, Record<Slug, Copy>> = {
  'zh-CN': {
    'playable-creative-platform': {
      experience: '项目经历', name: '项目名称', period: '项目时间', description: '项目描述', responsibilities: '主要职责与成果',
      items: [
        '参与 Playable 创意平台前端建设，围绕广告素材管理与在线编辑，完善从素材准备到渠道适配的工作流程。',
        '使用 React / Next.js 实现平台 Web 界面和素材编辑体验，支持按渠道组织创意素材。',
        '配合 AppLovin、Unity、Facebook、Google Ads、Moloco 等十多个广告渠道的素材管理与交付场景。',
      ],
      architecture: '实现方式',
      implementation: '平台以 React / Next.js 提供在线素材管理与编辑界面，并围绕多个广告渠道组织素材工作流。不同项目能力分别落在创意平台、Web SDK 和 Cocos 框架层，形成从内容制作到运行时适配的协作关系。',
    },
    'web-playable-sdk': {
      experience: '项目经历', name: '项目名称', period: '项目时间', description: '项目描述', responsibilities: '主要职责与成果',
      items: [
        '参与 Web Playable SDK / Analysis 建设，使用 TypeScript 对接可玩广告运行所需的广告网络能力。',
        '将 MRAID、Google、Facebook、Vungle 等渠道要求整理为标准化接口，降低业务接入不同渠道时的适配成本。',
        '为创意平台及 Web 可玩广告内容提供可复用的渠道集成基础。',
      ],
      architecture: '实现方式',
      implementation: 'SDK 作为 Web 可玩广告与广告网络之间的适配层，把各渠道接入能力收敛到统一的 TypeScript 接口，供上层创意内容调用。',
    },
    'cocos-playable-framework': {
      experience: '项目经历', name: '项目名称', period: '项目时间', description: '项目描述', responsibilities: '主要职责与成果',
      items: [
        '参与基于 Cocos Creator 3.8.x 的 Playable SDK 与框架建设，为可玩广告项目提供引擎侧基础能力。',
        '开发 RPG 类可玩广告框架和可复用组件，支持项目在统一的引擎基础上组织玩法与界面。',
        '使用 TypeScript 沉淀 SDK、框架和公共组件，减少不同可玩广告项目重复搭建基础模块的工作。',
      ],
      architecture: '实现方式',
      implementation: 'Cocos 相关工作包含 SDK、通用框架、RPG 项目框架和可复用组件，基于 Cocos Creator 3.8.x 与 TypeScript，为具体可玩广告项目提供引擎层的公共实现。',
    },
  },
  en: {
    'playable-creative-platform': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', description: 'Description', responsibilities: 'Responsibilities and outcomes',
      items: [
        'Contributed to the frontend of a playable creative platform, improving workflows from asset preparation and online editing to channel delivery.',
        'Built the web interface and online asset-editing experience with React / Next.js, organizing creative assets around advertising channels.',
        'Supported asset-management and delivery scenarios across more than ten channels, including AppLovin, Unity, Facebook, Google Ads, and Moloco.',
      ],
      architecture: 'Implementation',
      implementation: 'The platform uses React / Next.js for online creative management and editing, with workflows organized around multiple advertising channels. The creative platform, Web SDK, and Cocos framework provide separate layers from content production through runtime adaptation.',
    },
    'web-playable-sdk': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', description: 'Description', responsibilities: 'Responsibilities and outcomes',
      items: [
        'Contributed to the Web Playable SDK / Analysis, using TypeScript to integrate advertising-network capabilities required by playable ads.',
        'Organized requirements from MRAID, Google, Facebook, and Vungle behind standardized interfaces to reduce per-network integration effort for consuming projects.',
        'Provided reusable channel-integration foundations for the creative platform and web playable content.',
      ],
      architecture: 'Implementation',
      implementation: 'The SDK acts as an adapter between web playable content and advertising networks, consolidating network integrations behind shared TypeScript interfaces for upper-layer creative projects.',
    },
    'cocos-playable-framework': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', description: 'Description', responsibilities: 'Responsibilities and outcomes',
      items: [
        'Contributed to the Playable SDK and framework on Cocos Creator 3.8.x, providing engine-level foundations for playable-ad projects.',
        'Developed an RPG-oriented playable framework and reusable components so projects could organize gameplay and UI on a shared engine foundation.',
        'Built SDK, framework, and common components with TypeScript to reduce repeated setup work across playable projects.',
      ],
      architecture: 'Implementation',
      implementation: 'The Cocos work spans an SDK, a general framework, an RPG project framework, and reusable components, built with Cocos Creator 3.8.x and TypeScript to provide shared engine-level implementations to playable projects.',
    },
  },
};

export function getFunPlusProjectExperience(locale: Locale, slug: Slug) {
  const text = copy[locale][slug];
  const project = getResumeProject(locale, slug);
  return { description: project.summary, responsibilities: text.items };
}

export default function FunPlusCaseStudy({ slug, locale }: { slug: Slug; locale: Locale }) {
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
