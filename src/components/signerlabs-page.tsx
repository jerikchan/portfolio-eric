import Link from 'next/link';
import { listProjects } from '@/lib/api';
import { contentByLocale } from '@/resources/content';
import { ProjectCard } from '@/components/projects';
import type { Locale } from '@/resources/resume-projects';

export default async function SignerlabsPage({ locale }: { locale: Locale }) {
  const copy = contentByLocale[locale];
  const projects = (await listProjects(locale)).filter(({ metadata }) => metadata.company === 'Signerlabs');
  const utilitymax = projects.find(({ slug }) => slug === 'utilitymax')!;
  const prefix = locale === 'en' ? '' : '/zh-CN';
  return <main className="max-w-5xl mx-auto px-6 py-16 md:py-24" lang={locale}>
    <Link href={`${prefix}/resume`} className="text-sm text-muted-foreground hover:text-foreground">← {copy.resume.title}</Link>
    <header className="mt-10 mb-14"><p className="text-xs font-mono tracking-widest text-muted-foreground mb-3">EXPERIENCE / PRODUCT PORTFOLIO · AUG 2024 — AUG 2025</p><h1 className="text-4xl sm:text-5xl font-bold">Signerlabs<span className="text-amber-700">.</span></h1><p className="max-w-2xl mt-5 leading-relaxed text-muted-foreground">{copy.signerlabs.intro}</p><p className="mt-3 text-sm text-muted-foreground">{projects.length} {locale === 'en' ? 'resume-listed projects' : '个简历项目'}</p></header>
    <section className="mb-16"><div className="grid grid-cols-1 lg:grid-cols-2 gap-4">{projects.map(({ metadata, slug }) => <ProjectCard key={slug} metadata={metadata} slug={slug} locale={locale} featured={metadata.featuredRank === 1} />)}</div></section>
    <section className="rounded-2xl border border-border bg-surface p-6 sm:p-9">
      <p className="text-xs font-mono tracking-widest text-muted-foreground mb-3">{locale === 'en' ? 'BACKEND OWNERSHIP' : '后端开发负责项目'}</p>
      <h2 className="text-2xl sm:text-3xl font-bold mb-4"><Link href={`${prefix}/projects/utilitymax`} className="hover:opacity-70">UtilityMax ↗</Link></h2>
      <p className="leading-relaxed text-muted-foreground mb-6">{copy.signerlabs.utilitymax}</p>
      <p className="text-sm leading-relaxed mb-6">{utilitymax.metadata.challenge}</p>
      <ul className="flex flex-wrap gap-1.5">{utilitymax.metadata.stack.map((tech) => <li key={tech} className="px-2.5 py-0.5 bg-background rounded-full text-xs text-muted-foreground border border-border">{tech}</li>)}</ul>
    </section>
  </main>;
}
