import JSONLd from '@/components/jsonld';
import { ProjectCard } from '@/components/projects';
import { listProjects } from '@/lib/api';
import buildPageMetadata from '@/lib/seo';
import { contentByLocale } from '@/resources/content';
import { baseURL } from '@/resources/config';
import type { Locale } from '@/resources/resume-projects';

export default async function ProjectCatalogPage({ locale }: { locale: Locale }) {
  const projects = await listProjects(locale);
  const copy = contentByLocale[locale].projects;
  const groups = [...new Set(projects.map(({ metadata }) => metadata.company))];
  const basePath = locale === 'en' ? '' : '/zh-CN';
  const jsonLd = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: copy.indexTitle, url: `${baseURL}${basePath}/projects`, creator: { '@type': 'Person', name: 'Zhuoli Chen' } };
  return <main className="min-h-screen max-w-5xl mx-auto px-6 py-16 md:py-24" lang={locale}>
    <JSONLd json={jsonLd} />
    <header className="mb-14"><p className="text-xs font-mono tracking-widest text-muted-foreground mb-3">{copy.indexLabel}</p><h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">{locale === 'en' ? 'All resume projects' : '全部简历项目'}</h1><p className="text-muted-foreground max-w-2xl leading-relaxed">{copy.indexIntro}</p></header>
    <div className="space-y-12">{groups.map((company) => <section key={company} className="border-t border-border pt-5"><h2 className="font-semibold text-lg mb-5">{company}</h2><div className="grid grid-cols-1 lg:grid-cols-2 gap-4">{projects.filter(({ metadata }) => metadata.company === company).map(({ metadata, slug }) => <ProjectCard key={slug} metadata={metadata} slug={slug} locale={locale} />)}</div></section>)}</div>
  </main>;
}
