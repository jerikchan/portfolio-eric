import type { ProjectMetadata } from '@/interfaces/project';
import type { ResumeProject } from '@/resources/resume-projects';

export function getProjectMetadata(project: ResumeProject): ProjectMetadata {
  return {
    slug: project.slug,
    title: project.title,
    category: project.category,
    company: project.company,
    period: project.period,
    role: project.role ?? 'Product team contributor',
    description: project.summary,
    goal: project.summary,
    challenge: project.architecture,
    stack: project.stack,
    ...(project.url?.includes('github.com') ? { github: project.url } : {}),
    ...(project.url && !project.url.includes('github.com') ? { demo: project.url } : {}),
    ...(project.featuredRank ? { featuredRank: project.featuredRank } : {}),
    publishedAt: new Date('2026-12-07T00:00:00.000Z'),
    lastModified: new Date('2026-12-07T00:00:00.000Z'),
  };
}
