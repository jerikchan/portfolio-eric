import type { Metadata } from 'next';
import ResumePage from '@/components/resume-page';
import { contentByLocale } from '@/resources/content';
import buildPageMetadata from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({ title: '简历', fullTitle: '简历 — Eric Chan', description: contentByLocale['zh-CN'].resume.summary, path: '/zh-CN/resume', openGraph: { locale: 'zh_CN' } });
export default function Page() { return <ResumePage locale="zh-CN" />; }
