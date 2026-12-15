import JSONLd from '@/components/jsonld';
import KaratPracticeSection from '@/components/karat-practice-section';
import type { ProjectData } from '@/interfaces/project';
import { contentByLocale } from '@/resources/content';
import type { Locale } from '@/resources/resume-projects';
import { baseURL } from '@/resources/config';
import Image from 'next/image';

export default function ProjectView({ project, locale }: { project: ProjectData; locale: Locale }) {
  const { metadata, component: MDXComponent, slug } = project;
  const copy = contentByLocale[locale].projects;
  const basePath = locale === 'en' ? '' : '/zh-CN';
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Article', headline: metadata.title,
    description: metadata.description, author: { '@type': 'Person', name: 'Eric Chan' },
    url: `${baseURL}${basePath}/projects/${slug}`,
    ...(metadata.image ? { image: `${baseURL}${metadata.image}` } : {}),
  };
  return (
    <main className="min-h-screen max-w-3xl mx-auto px-6 py-16 md:py-24" lang={locale}>
      <JSONLd json={jsonLd} />
      <article>
        <header className="mb-12">
          <a href={`${basePath}/projects`} className="inline-block text-sm text-muted-foreground hover:text-foreground mb-10">← {copy.all}</a>
          <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">{metadata.company} · {metadata.category}</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">{metadata.title}</h1>
          <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground mb-7">
            <span><strong className="text-foreground">{copy.role}:</strong> {metadata.role}</span>
            <span><strong className="text-foreground">{copy.period}:</strong> {metadata.period}</span>
          </div>
          {metadata.stack?.length > 0 && <ul className="flex flex-wrap gap-1.5 mb-7">{metadata.stack.map((tech) => <li key={tech} className="inline-flex rounded-full bg-surface-raised px-3 py-1 text-sm font-medium text-muted-foreground border border-border">{tech}</li>)}</ul>}
          {metadata.image && <div className="relative w-full mb-7 overflow-hidden rounded-xl border border-border"><Image src={metadata.image} alt={metadata.title} width={1200} height={675} priority /></div>}
          <div className="flex gap-5">{metadata.github && <a href={metadata.github} target="_blank" rel="noopener noreferrer" className="text-sm font-medium underline underline-offset-4">GitHub ↗</a>}{metadata.demo && <a href={metadata.demo} target="_blank" rel="noopener noreferrer" className="text-sm font-medium underline underline-offset-4">{locale === 'en' ? 'Product ↗' : '项目网站 ↗'}</a>}</div>
        </header>
        <KaratPracticeSection locale={locale} slug={slug} className="mb-12" />
        <section className="prose max-w-none prose-stone prose-lg prose-headings:text-foreground prose-headings:font-semibold prose-a:text-foreground prose-a:underline prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground prose-code:bg-surface-raised prose-code:text-accent prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:hidden prose-code:after:hidden">
          <MDXComponent />
        </section>
      </article>
    </main>
  );
}
