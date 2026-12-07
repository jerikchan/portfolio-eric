import type { ProjectData } from "@/interfaces/project";
import path from 'node:path';
import { readdir } from 'node:fs/promises';
import type { Locale } from "@/resources/resume-projects";

export async function getProject(slug: string, locale: Locale = "en"): Promise<ProjectData> {
  const mdxFile = locale === "en" ? slug : `${slug}.zh-CN`;
  const post = await import(`@/content/projects/${mdxFile}.mdx`);
  const metadata = post.metadata;
  return {
    slug,
    metadata,
    component: post.default,
  };
}

export async function listProjects(locale: Locale = "en"): Promise<
  Omit<ProjectData, "component">[]
> {
  const directory = path.join(process.cwd(), 'src/content/projects');
  const suffix = locale === 'en' ? '.mdx' : '.zh-CN.mdx';
  const files = (await readdir(directory)).filter((file) => file.endsWith(suffix) && (locale === 'zh-CN' || !file.endsWith('.zh-CN.mdx')));

  const projects = await Promise.all(
    files.map(async (file) => {
      const stem = path.basename(file, path.extname(file));
      const slug = locale === "en" ? stem : stem.replace(/\.zh-CN$/, "");
      const { metadata } = await getProject(slug, locale);
      if (!metadata) {
        console.error(`Project metadata missing for ${locale}/${slug} (${file})`);
        return null;
      }
      return {
        slug,
        metadata,
      };
    }),
  );

  return projects.filter((project): project is NonNullable<typeof project> => project !== null);
}

