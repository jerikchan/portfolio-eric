import { getResumeProject } from '@/resources/resume-projects';
import type { Locale } from '@/resources/resume-projects';

type Slug = 'jiama-banquet-admin' | 'jiama-driving-school-admin';
type Copy = {
  experience: string; name: string; period: string; description: string; responsibilities: string;
  items: string[]; implementation: string; boundary: string;
};

const copy: Record<Locale, Record<Slug, Copy>> = {
  'zh-CN': {
    'jiama-banquet-admin': {
      experience: '项目经历', name: '项目名称', period: '项目时间', description: '项目描述', responsibilities: '主要职责与成果',
      items: [
        '参与酒宴及酒店业务后台的前端开发，围绕运营人员的日常信息管理流程实现管理界面。',
        '使用 Vue、Vben 和 Ant Design 构建后台页面，完成业务数据的录入、查询与维护交互。',
        '复用管理框架和通用 UI 组件，保持不同业务页面的操作方式与视觉结构一致。',
      ],
      implementation: '项目采用 Vue 管理端架构，以 Vben 提供后台应用基础框架，使用 Ant Design 构建表单、列表和操作界面。',
      boundary: '项目介绍聚焦酒宴管理系统的 Web 前端实现，不扩写未确认的业务模块和项目数据。',
    },
    'jiama-driving-school-admin': {
      experience: '项目经历', name: '项目名称', period: '项目时间', description: '项目描述', responsibilities: '主要职责与成果',
      items: [
        '参与驾校学员与考试运营管理系统的前端开发，围绕学员信息和考试业务构建后台使用界面。',
        '使用 Vue、Vben 和 Ant Design 实现管理页面及数据录入、查询等常用交互。',
        '将后台框架提供的表单、表格和导航能力组织为面向驾校运营人员的业务界面。',
      ],
      implementation: '项目使用 Vue 构建管理端，基于 Vben 管理框架组织页面结构，并使用 Ant Design 完成后台数据管理界面。',
      boundary: '项目介绍限定在学员记录和考试运营相关的 Web 管理端前端，不补写未确认的业务细节。',
    },
  },
  en: {
    'jiama-banquet-admin': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', description: 'Description', responsibilities: 'Responsibilities and outcomes',
      items: [
        'Contributed to the frontend of an administration system for banquet and hospitality operations, supporting day-to-day information management.',
        'Built admin pages with Vue, Vben, and Ant Design for common data entry, search, and maintenance interactions.',
        'Reused the admin framework and shared UI components to keep page structures and interactions consistent.',
      ],
      implementation: 'The project uses a Vue admin architecture, with Vben as the application framework and Ant Design for forms, lists, and operational interfaces.',
      boundary: 'This description focuses on the banquet system frontend and avoids unverified feature details or project metrics.',
    },
    'jiama-driving-school-admin': {
      experience: 'PROJECT EXPERIENCE', name: 'Project', period: 'Period', description: 'Description', responsibilities: 'Responsibilities and outcomes',
      items: [
        'Contributed to the frontend of a driving-school administration system for student records and exam operations.',
        'Built admin pages with Vue, Vben, and Ant Design, including common data-entry and search interactions.',
        'Organized framework-provided forms, tables, and navigation into an operational interface for driving-school staff.',
      ],
      implementation: 'The project uses Vue for its administration frontend, Vben to organize the application structure, and Ant Design for data-management interfaces.',
      boundary: 'This description is limited to the student-record and exam-operations frontend, without adding unverified business details.',
    },
  },
};

export function getJiamaProjectExperience(locale: Locale, slug: Slug) {
  const text = copy[locale][slug];
  const project = getResumeProject(locale, slug);
  return { description: project.summary, responsibilities: text.items };
}

export default function JiamaCaseStudy({ slug, locale }: { slug: Slug; locale: Locale }) {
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
      <h2 className="mb-2 mt-0 text-base font-semibold text-foreground">{locale === 'zh-CN' ? '实现方式' : 'Implementation'}</h2>
      <p className="m-0 text-sm leading-relaxed text-muted-foreground">{text.implementation}</p>
      <p className="mb-0 mt-3 border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">{project.stack.join(' · ')}</p>
    </section>
  </div>;
}
