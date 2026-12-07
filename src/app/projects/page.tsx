import type { Metadata } from 'next';
import ProjectCatalogPage from '@/components/project-catalog-page';
import buildPageMetadata from '@/lib/seo';
import { contentByLocale } from '@/resources/content';

export const metadata: Metadata = buildPageMetadata({ title: 'Projects', fullTitle: 'Projects — Zhuoli Chen', description: contentByLocale.en.projects.indexIntro, path: '/projects' });
export default function Page() { return <ProjectCatalogPage locale="en" />; }
