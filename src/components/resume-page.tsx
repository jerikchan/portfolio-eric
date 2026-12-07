import Link from 'next/link';
import { listProjects } from '@/lib/api';
import { contentByLocale } from '@/resources/content';
import { resumeByLocale } from '@/resources/resume';
import type { Locale } from '@/resources/resume-projects';

export default async function ResumePage({ locale }: { locale: Locale }) {
  const copy = contentByLocale[locale].resume;
  const resume = resumeByLocale[locale];
  const projects = await listProjects(locale);
  const featured = projects.filter(({ metadata }) => metadata.featuredRank).sort((a, b) => (a.metadata.featuredRank ?? 99) - (b.metadata.featuredRank ?? 99));
  const prefix = locale === 'en' ? '' : '/zh-CN';
  return <main className="max-w-3xl mx-auto px-6 py-16 md:py-24" lang={locale}>
    <div className="flex justify-between items-start gap-4 mb-12"><div><p className="text-xs font-mono tracking-widest text-muted-foreground mb-2">EXPERIENCE / PROFILE</p><h1 className="text-4xl font-bold">{copy.title}</h1></div><div className="flex flex-col items-end gap-3"><Link href={prefix || '/'} className="text-sm underline underline-offset-4">{copy.back}</Link><Link href={`${prefix}/consultant-profile`} className="text-sm underline underline-offset-4">{copy.consultant} ↗</Link><Link href={`${prefix}/interview-practice`} className="text-sm underline underline-offset-4">{copy.interviewPractice} ↗</Link></div></div>
    <section className="pb-8 border-b border-border"><p className="text-2xl font-semibold">Eric Chan</p><p className="text-sm text-muted-foreground mt-2">{copy.role}</p><p className="text-sm text-muted-foreground mt-2">jerikchan@gmail.com · github.com/jerikchan</p></section>
    <section className="grid sm:grid-cols-[150px_1fr] gap-5 py-8 border-b border-border"><h2 className="text-xs tracking-widest text-muted-foreground">{copy.summaryLabel}</h2><p className="leading-relaxed">{copy.summary}</p></section>
    <section className="grid sm:grid-cols-[150px_1fr] gap-5 py-8 border-b border-border"><h2 className="text-xs tracking-widest text-muted-foreground">{copy.experience}</h2><div className="space-y-7">{resume.roles.map((role) => <article key={role.company}><div className="flex flex-wrap justify-between gap-2"><h3 className="font-semibold">{role.company}</h3><span className="text-xs text-muted-foreground">{role.dates}</span></div><p className="text-sm mt-1">{role.title}</p><p className="text-sm text-muted-foreground mt-2 leading-relaxed">{role.detail}</p>{role.company.includes('Signerlabs') && <Link className="inline-block text-sm underline underline-offset-4 mt-2" href={`${prefix}/experience/signerlabs`}>{locale === 'en' ? 'See Signerlabs project outlines' : '查看 Signerlabs 项目大纲'} ↗</Link>}</article>)}</div></section>
    <section className="grid sm:grid-cols-[150px_1fr] gap-5 py-8 border-b border-border"><h2 className="text-xs tracking-widest text-muted-foreground">{copy.projects}</h2><div className="flex flex-wrap gap-3">{featured.map(({ slug, metadata }) => <Link key={slug} className="px-3 py-2 rounded-full border border-border text-sm hover:bg-surface-raised" href={`${prefix}/projects/${slug}`}>{metadata.title} ↗</Link>)}</div></section>
    <section className="grid sm:grid-cols-[150px_1fr] gap-5 py-8 border-b border-border"><h2 className="text-xs tracking-widest text-muted-foreground">{copy.skills}</h2><div className="space-y-4">{resume.skills.map((skill) => <div key={skill.label}><strong className="text-sm">{skill.label}</strong><p className="text-sm text-muted-foreground mt-1">{skill.value}</p></div>)}</div></section>
    <section className="grid sm:grid-cols-[150px_1fr] gap-5 py-8"><h2 className="text-xs tracking-widest text-muted-foreground">{copy.education}</h2><div><strong>{resume.education}</strong><p className="text-sm text-muted-foreground mt-1">{copy.degree}</p></div></section>
  </main>;
}
