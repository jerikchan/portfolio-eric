import type { Metadata } from 'next';
import SignerlabsPage from '@/components/signerlabs-page';
import { contentByLocale } from '@/resources/content';
import buildPageMetadata from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({ title: 'Signerlabs 项目', fullTitle: 'Signerlabs 项目 — Eric Chan', description: contentByLocale['zh-CN'].signerlabs.intro, path: '/zh-CN/experience/signerlabs', openGraph: { locale: 'zh_CN' } });
export default function Page() { return <SignerlabsPage locale="zh-CN" />; }
