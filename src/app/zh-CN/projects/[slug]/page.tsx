import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectView from '@/components/project-view';
import { getProject, listProjects } from '@/lib/api';
import buildPageMetadata from '@/lib/seo';
import { person } from '@/resources/content';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await listProjects('zh-CN');
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { metadata } = await getProject(decodeURIComponent(slug), 'zh-CN');
  return buildPageMetadata({
    title: metadata.title, fullTitle: `${metadata.title} — Eric Chan`, description: metadata.description,
    path: `/zh-CN/projects/${slug}`,
    openGraph: { type: 'article', authors: [person.name], tags: metadata.stack, section: metadata.category, locale: 'zh_CN', ...(metadata.image ? { images: [{ url: metadata.image }] } : {}) },
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  let project;
  try { project = await getProject(decodeURIComponent(slug), 'zh-CN'); }
  catch { notFound(); }
  return <ProjectView project={project} locale="zh-CN" />;
}
