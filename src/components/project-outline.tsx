import { getResumeProject } from '@/resources/resume-projects';
import { contentByLocale } from '@/resources/content';
import type { Locale } from '@/resources/resume-projects';

export default function ProjectOutline({ slug, locale }: { slug: string; locale: Locale }) {
  const project = getResumeProject(locale, slug);
  const copy = contentByLocale[locale].projects;
  return <div className="space-y-8">
    <section><h2>{copy.goal}</h2><p>{project.summary}</p></section>
    <section>
      <h2>{copy.architecture}</h2>
      <p>{project.architecture}</p>
      {project.architectureDirectory && <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold">{copy.directoryMap}</h3>
        <pre className="overflow-x-auto rounded-lg border border-border bg-surface-raised p-4 font-mono text-xs leading-6 text-foreground">{project.architectureDirectory}</pre>
      </div>}
    </section>
  </div>;
}
