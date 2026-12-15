import KaratPractice from '@/components/karat-practice';
import { karatProjects } from '@/content/karat-practice';
import { resumeProjectsByLocale, type Locale } from '@/resources/resume-projects';

export default function KaratPracticeSection({ locale, slug, className }: { locale: Locale; slug?: string; className?: string }) {
  const projects = resumeProjectsByLocale[locale]
    .filter((project) => !slug || project.slug === slug)
    .flatMap(({ slug, title }) => {
      const studyProject = karatProjects.find((project) => project.slug === slug);
      return studyProject ? [{ ...studyProject, title }] : [];
    });

  if (projects.length === 0) return null;

  return <KaratPractice key={slug ?? 'all'} locale={locale} projects={projects} filterProjects={!slug} className={className} />;
}
