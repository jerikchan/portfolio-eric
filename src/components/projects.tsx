import Link from 'next/link';
import { ArrowRight } from '@/lib/icons';
import { listProjects } from '@/lib/api';
import type { Locale } from '@/resources/resume-projects';
import { contentByLocale } from '@/resources/content';
import ScrollAnimation from './scroll_animation';

export function ProjectCard({ metadata, slug, locale, featured = false }: {
  metadata: Awaited<ReturnType<typeof listProjects>>[number]['metadata'];
  slug: string;
  locale: Locale;
  featured?: boolean;
}) {
  const href = locale === 'en' ? `/projects/${slug}` : `/zh-CN/projects/${slug}`;
  return (
    <article className={`group relative flex min-w-0 flex-col border border-border bg-background rounded-xl hover:border-border-subtle transition-colors ${featured ? 'p-6 sm:p-7' : 'p-5'}`}>
      {featured && <div className="h-36 rounded-lg mb-5 bg-gradient-to-br from-amber-100 via-stone-100 to-emerald-100 dark:from-stone-800 dark:via-stone-900 dark:to-emerald-950 flex items-center justify-center"><span className="max-w-full break-words px-3 text-center font-semibold text-3xl tracking-tight">{metadata.title}</span></div>}
      <div className={`mb-2 min-w-0 ${featured ? 'flex flex-col gap-1' : 'flex items-start justify-between gap-3'}`}>
        <div className="min-w-0"><p className="text-[10px] tracking-widest uppercase text-muted-foreground mb-1">{metadata.category}</p>
          <h3 className="break-words text-lg font-semibold text-foreground"><Link href={href} className="after:absolute after:inset-0">{metadata.title}</Link></h3>
        </div>
        <span className={`text-xs text-muted-foreground ${featured ? '' : 'whitespace-nowrap'}`}>{metadata.period}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{metadata.goal}</p>
      <p className="text-xs text-muted-foreground leading-relaxed mb-4">{metadata.challenge}</p>
      <ul className="flex flex-wrap gap-1.5 mt-auto relative z-10">{metadata.stack.map((tech) => <li key={tech} className="px-2.5 py-0.5 bg-surface-raised rounded-full text-[11px] font-medium text-muted-foreground border border-border">{tech}</li>)}</ul>
    </article>
  );
}

export default async function ProjectsSection({ id, locale = 'en' }: { id: string; locale?: Locale }) {
  const copy = contentByLocale[locale].projects;
  const projects = await listProjects(locale);
  const featured = projects.filter(({ metadata }) => metadata.featuredRank).sort((a, b) => (a.metadata.featuredRank ?? 99) - (b.metadata.featuredRank ?? 99));
  const remaining = projects.filter(({ metadata }) => !metadata.featuredRank);
  const companies = [...new Set(remaining.map(({ metadata }) => metadata.company))];
  return (
    <ScrollAnimation id={id} className="bg-surface">
      <div className="py-20">
        <p className="text-sm font-mono text-muted-foreground mb-2 tracking-wide">{copy.featuredLabel}</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">{copy.featuredTitle}</h2>
        <p className="text-muted-foreground mb-10 max-w-xl leading-relaxed">{copy.featuredIntro}</p>
        <div className="grid grid-cols-1 gap-5">
          {featured.map(({ metadata, slug }) => <ProjectCard key={slug} metadata={metadata} slug={slug} locale={locale} featured />)}
        </div>
        <div className="mt-20 mb-8 border-t border-border pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div><p className="text-sm font-mono text-muted-foreground mb-2 tracking-wide">{copy.indexLabel}</p><h3 className="text-2xl font-bold text-foreground">{copy.indexTitle}</h3></div>
          <p className="text-sm text-muted-foreground max-w-md leading-relaxed">{copy.indexIntro}</p>
        </div>
        <div className="space-y-10">
          {companies.map((company) => <section key={company} className="border-t border-border pt-5">
            <h4 className="font-semibold text-foreground mb-5">{company}</h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {remaining.filter(({ metadata }) => metadata.company === company).map(({ metadata, slug }) => <ProjectCard key={slug} metadata={metadata} slug={slug} locale={locale} />)}
            </div>
          </section>)}
        </div>
        <div className="mt-10 text-center"><Link href={locale === 'en' ? '/projects' : '/zh-CN/projects'} className="relative z-10 inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-foreground rounded-full border border-border hover:bg-surface-raised transition-colors">{copy.all}<ArrowRight className="w-4 h-4" /></Link></div>
      </div>
    </ScrollAnimation>
  );
}
