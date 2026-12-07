import type { Metadata } from 'next';
import ProjectCatalogPage from '@/components/project-catalog-page';
import buildPageMetadata from '@/lib/seo';
import { contentByLocale } from '@/resources/content';

export const metadata: Metadata = buildPageMetadata({ title: '项目一览', fullTitle: '项目一览 — Eric Chan', description: contentByLocale['zh-CN'].projects.indexIntro, path: '/zh-CN/projects', openGraph: { locale: 'zh_CN' } });
export default function Page() { return <ProjectCatalogPage locale="zh-CN" />; }
