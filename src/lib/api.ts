import type { ProjectData } from "@/interfaces/project";
import { getProjectMetadata } from '@/lib/project-metadata';
import { getResumeProject, resumeProjectsByLocale, type Locale } from "@/resources/resume-projects";

export async function getProject(slug: string, locale: Locale = "en"): Promise<ProjectData> {
  const metadata = getProjectMetadata(getResumeProject(locale, slug));
  const mdxFile = locale === "en" ? slug : `${slug}.zh-CN`;
  const post = await import(`@/content/projects/${mdxFile}.mdx`);
  return {
    slug,
    metadata,
    component: post.default,
  };
}

export async function listProjects(locale: Locale = "en"): Promise<
  Omit<ProjectData, "component">[]
> {
  return resumeProjectsByLocale[locale].map((project) => ({
    slug: project.slug,
    metadata: getProjectMetadata(project),
  }));
}

