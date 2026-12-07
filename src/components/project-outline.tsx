import { getResumeProject } from '@/resources/resume-projects';
import { contentByLocale } from '@/resources/content';
import type { Locale } from '@/resources/resume-projects';

export default function ProjectOutline({ slug, locale }: { slug: string; locale: Locale }) {
  const project = getResumeProject(locale, slug);
  const copy = contentByLocale[locale].projects;
  return <div className="space-y-8">
    <section><h2>{copy.goal}</h2><p>{project.summary}</p></section>
    <section><h2>{copy.architecture}</h2><p>{project.architecture}</p></section>
  </div>;
}
