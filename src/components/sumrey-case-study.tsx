import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type SumreyCopy = {
  experience: string; name: string; period: string; descriptionLabel: string; responsibilitiesLabel: string;
  description: string; responsibilities: string[]; scope: string; scopeText: string; architecture: string;
  architectureText: string; routes: string; home: string; support: string; stack: string;
};

const copy = {
  'zh-CN': {
    experience: '项目经历', name: '项目名称', period: '项目时间', descriptionLabel: '项目描述', responsibilitiesLabel: '主要职责与成果',
    description: '面向英语阅读产品的双语官网，负责介绍产品体验并引导访客下载移动应用。',
    responsibilities: [
      '负责官网前端页面，基于 Next.js App Router 搭建中英文产品首页及配套内容页面。',
      '将首屏介绍、产品功能演示、应用下载入口、FAQ 等内容组织为可复用页面区块，并配合动效和响应式布局呈现产品体验。',
      '完善隐私政策、使用条款和会员条款等中英文页面，统一主站导航、页脚和语言切换体验。',
    ],
    scope: '工作范围',
    scopeText: '本文只介绍 Sumrey 官网的前端实现。移动应用、账号服务和产品后端不属于这部分工作的交付范围。',
    architecture: '官网页面结构',
    architectureText: '路由层负责语言与页面入口，首页由多个可组合区块构成；共享布局提供导航和页脚，内容页承载产品政策与说明。',
    routes: 'src/app/[locale]/(main)/',
    home: 'page.tsx → Hero → Features → Demo → Download CTA → FAQ',
    support: 'membership-terms/ · privacy-policy/ · terms-of-use/',
    stack: 'Next.js App Router · next-intl · React · Tailwind CSS · Framer Motion',
  },
  en: {
    experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', descriptionLabel: 'Description', responsibilitiesLabel: 'Responsibilities and outcomes',
    description: 'A bilingual marketing website for an English-reading product, focused on explaining the product experience and directing visitors to the mobile app.',
    responsibilities: [
      'Owned frontend pages for the marketing website, using Next.js App Router for the English and Chinese product homepage and supporting content pages.',
      'Organized the hero, feature demonstrations, app-download calls to action, and FAQ as reusable page sections, with responsive layouts and motion to present the product experience.',
      'Built English and Chinese privacy, terms-of-use, and membership-terms pages, with a consistent site navigation, footer, and locale-switching experience.',
    ],
    scope: 'Scope',
    scopeText: 'This case study covers the Sumrey marketing website frontend only. The mobile application, account services, and product backend are outside this work scope.',
    architecture: 'Website structure',
    architectureText: 'Locale-aware routes provide page entry points; the homepage composes reusable sections, while shared layouts supply navigation and footer and content routes host product policies.',
    routes: 'src/app/[locale]/(main)/',
    home: 'page.tsx → Hero → Features → Demo → Download CTA → FAQ',
    support: 'membership-terms/ · privacy-policy/ · terms-of-use/',
    stack: 'Next.js App Router · next-intl · React · Tailwind CSS · Framer Motion',
  },
} satisfies Record<Locale, SumreyCopy>;

export function getSumreyProjectExperience(locale: Locale) {
  const text = copy[locale];
  return { description: text.description, responsibilities: text.responsibilities };
}

export default function SumreyCaseStudy({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const project = getResumeProject(locale, 'sumrey');

  return <div className="not-prose space-y-8">
    <section aria-labelledby="sumrey-experience-heading" className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id="sumrey-experience-heading" className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{text.experience}</p>
      <dl className="grid gap-4 sm:grid-cols-[140px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{text.name}</dt><dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.period}</dt><dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.descriptionLabel}</dt><dd className="m-0 text-sm leading-relaxed text-muted-foreground">{text.description}</dd>
        <dt className="text-sm font-semibold text-foreground">{text.responsibilitiesLabel}</dt>
        <dd className="m-0"><ol className="m-0 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">{text.responsibilities.map(item => <li key={item}>{item}</li>)}</ol></dd>
      </dl>
    </section>

    <section className="space-y-3">
      <h2 className="m-0 text-xl font-semibold tracking-tight text-foreground">{text.architecture}</h2>
      <p className="m-0 max-w-3xl text-sm leading-relaxed text-muted-foreground">{text.architectureText}</p>
      <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
        <div className="rounded-xl border border-border bg-background p-4">
          <p className="m-0 font-mono text-xs text-muted-foreground">{text.routes}</p>
          <p className="mb-0 mt-2 text-sm font-medium text-foreground">{text.home}</p>
        </div>
        <div className="my-2 text-center font-mono text-muted-foreground" aria-hidden="true">↓</div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-background p-4"><p className="m-0 text-xs font-semibold text-foreground">Shared layout</p><p className="mb-0 mt-1 text-xs text-muted-foreground">Header · locale switcher · footer</p></div>
          <div className="rounded-xl border border-border bg-background p-4"><p className="m-0 text-xs font-semibold text-foreground">Supporting content</p><p className="mb-0 mt-1 break-words font-mono text-[10px] text-muted-foreground">{text.support}</p></div>
        </div>
      </div>
      <p className="m-0 font-mono text-[10px] text-muted-foreground">{text.stack}</p>
    </section>

    <aside className="rounded-xl border border-border bg-background p-4">
      <h2 className="mb-1 mt-0 text-sm font-semibold text-foreground">{text.scope}</h2>
      <p className="m-0 text-sm leading-relaxed text-muted-foreground">{text.scopeText}</p>
    </aside>
  </div>;
}
