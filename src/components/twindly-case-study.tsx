import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type Copy = {
  experience: string;
  name: string;
  period: string;
  descriptionLabel: string;
  responsibilitiesLabel: string;
  description: string;
  responsibilities: string[];
  overview: string;
  overviewText: string;
};

const copyByLocale: Record<Locale, Copy> = {
  'zh-CN': {
    experience: '项目经历',
    name: '项目名称',
    period: '项目时间',
    descriptionLabel: '项目描述',
    responsibilitiesLabel: '主要职责与成果',
    description: '一款 AI 交友社交应用，围绕个人资料、用户匹配和配对后的互动体验展开。',
    responsibilities: [
      '参与服务端开发，支持用户资料完善、刷卡匹配等核心社交流程。',
      '参与 AI 对话与推荐能力建设，将大语言模型融入匹配后的交流和用户推荐场景。',
    ],
    overview: '项目概述',
    overviewText: '产品结合资料 onboarding、滑动匹配、AI 对话与推荐评分，帮助用户发现合适的社交对象并开启交流。',
  },
  en: {
    experience: 'PROJECT EXPERIENCE',
    name: 'Project',
    period: 'Period',
    descriptionLabel: 'Description',
    responsibilitiesLabel: 'Responsibilities and outcomes',
    description: 'An AI-assisted dating and social app centered on user profiles, matching, and post-match interaction.',
    responsibilities: [
      'Contributed to backend workflows for profile onboarding and swipe-based matching.',
      'Contributed to AI conversation and recommendation capabilities, bringing language-model responses into post-match interactions and discovery.',
    ],
    overview: 'Project overview',
    overviewText: 'The product combines profile onboarding, swipe-based matching, AI-assisted conversations, and recommendation scoring to help users discover people and start a conversation.',
  },
};

export function getTwindlyProjectExperience(locale: Locale) {
  const copy = copyByLocale[locale];
  return { description: copy.description, responsibilities: copy.responsibilities };
}

export default function TwindlyCaseStudy({ locale }: { locale: Locale }) {
  const copy = copyByLocale[locale];
  const project = getResumeProject(locale, 'twindly');
  return <div className="not-prose space-y-8">
    <section aria-labelledby="twindly-experience-heading" className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <p id="twindly-experience-heading" className="mb-5 text-xs font-mono tracking-widest text-muted-foreground">{copy.experience}</p>
      <dl className="grid gap-4 sm:grid-cols-[140px_1fr]">
        <dt className="text-sm font-semibold text-foreground">{copy.name}</dt><dd className="m-0 text-sm text-muted-foreground">{project.title}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.period}</dt><dd className="m-0 text-sm text-muted-foreground">{project.period}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.descriptionLabel}</dt><dd className="m-0 text-sm leading-relaxed text-muted-foreground">{copy.description}</dd>
        <dt className="text-sm font-semibold text-foreground">{copy.responsibilitiesLabel}</dt>
        <dd className="m-0"><ol className="m-0 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground">{copy.responsibilities.map(item => <li key={item}>{item}</li>)}</ol></dd>
      </dl>
    </section>

    <section aria-labelledby="twindly-overview-heading" className="max-w-3xl">
      <h2 id="twindly-overview-heading" className="m-0 text-xl font-semibold tracking-tight text-foreground">{copy.overview}</h2>
      <p className="mb-0 mt-2 text-sm leading-relaxed text-muted-foreground">{copy.overviewText}</p>
    </section>
  </div>;
}
