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
    description: '一款以 AI × 心理学为支撑的社交约会 iPhone 应用，主打契合度优先（compatibility-first）而非无休止刷卡，帮助用户找到真正合拍的人，并直接进入经过验证的真实线下见面（交友或恋爱）。',
    responsibilities: [
      '参与服务端开发，支持用户资料 onboarding 与核心匹配流程。',
      '参与 AI 对话与契合度推荐评分能力建设，编排 Prompt 与大语言模型回复，支撑配对后的互动与用户推荐。',
    ],
    overview: '项目概述',
    overviewText: 'Twindly 以 AI × 心理学为基础，基于用户资料与行为信号生成 AI 契合度评分与深度匹配洞察报告，让用户不必无休止刷卡，就能找到真正合拍的人，并直接进入经过验证的真实线下见面（交友或恋爱）。',
  },
  en: {
    experience: 'PROJECT EXPERIENCE',
    name: 'Project',
    period: 'Period',
    descriptionLabel: 'Description',
    responsibilitiesLabel: 'Responsibilities and outcomes',
    description: 'An iPhone dating app built on AI and psychology. It puts compatibility ahead of endless swiping, helping users find people who truly fit and go straight to verified in-person meetups, for friendship or romance.',
    responsibilities: [
      'Contributed to backend workflows for profile onboarding and the core matching flow.',
      'Contributed to AI conversation and compatibility scoring capabilities, orchestrating prompts and language-model responses for post-match interaction and recommendations.',
    ],
    overview: 'Project overview',
    overviewText: 'Twindly is grounded in AI and psychology. It generates an AI compatibility score and an in-depth match insight report from profile and behavioral signals, so users can find people who truly fit without swiping endlessly, then move straight to verified in-person meetups, for friendship or romance.',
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
