import { listProjects } from "@/lib/api";
import { listInterviewTopics } from "@/lib/interview-practice";
import { baseURL } from "@/resources/config";
import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, zhProjects] = await Promise.all([listProjects('en'), listProjects('zh-CN')]);
  const interviewTopics = listInterviewTopics();
  const staticPaths = [
    '',
    '/projects',
    '/resume',
    '/consultant-profile',
    '/interview-practice',
    '/zh-CN',
    '/zh-CN/projects',
    '/zh-CN/resume',
    '/zh-CN/consultant-profile',
    '/zh-CN/interview-practice',
  ];
  return [
    ...staticPaths.map((path) => ({
      url: `${baseURL}${path || '/'}`,
      lastModified: new Date('2026-12-09'),
      priority: path === '' || path === '/zh-CN' ? 1 : 0.7,
    })),
    ...projects.map(({ slug, metadata: { lastModified } }) => ({
      url: `${baseURL}/projects/${slug}`,
      lastModified,
      priority: 0.6,
    })),
    ...zhProjects.map(({ slug, metadata: { lastModified } }) => ({
      url: `${baseURL}/zh-CN/projects/${slug}`,
      lastModified,
      priority: 0.6,
    })),
    ...interviewTopics.flatMap(({ slug }) => [
      { url: `${baseURL}/interview-practice/${slug}`, lastModified: new Date('2026-12-09'), priority: 0.6 },
      { url: `${baseURL}/zh-CN/interview-practice/${slug}`, lastModified: new Date('2026-12-09'), priority: 0.6 },
    ]),
  ];
}
