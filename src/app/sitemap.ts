import { listProjects } from "@/lib/api";
import { baseURL } from "@/resources/config";
import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, zhProjects] = await Promise.all([listProjects('en'), listProjects('zh-CN')]);
  const staticPaths = ['', '/projects', '/resume', '/consultant-profile', '/experience/signerlabs', '/zh-CN', '/zh-CN/projects', '/zh-CN/resume', '/zh-CN/consultant-profile', '/zh-CN/experience/signerlabs'];
  return [
    ...staticPaths.map((path) => ({ url: `${baseURL}${path || '/'}`, lastModified: new Date('2026-12-07'), priority: path === '' || path === '/zh-CN' ? 1 : 0.7 })),
    ...projects.map(({ slug, metadata: { lastModified } }) => ({ url: `${baseURL}/projects/${slug}`, lastModified, priority: 0.6 })),
    ...zhProjects.map(({ slug, metadata: { lastModified } }) => ({ url: `${baseURL}/zh-CN/projects/${slug}`, lastModified, priority: 0.6 })),
  ];
}

