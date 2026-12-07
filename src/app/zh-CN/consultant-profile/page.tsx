import type { Metadata } from 'next';
import ConsultantProfilePage from '@/components/consultant-profile-page';
import { contentByLocale } from '@/resources/content';
import buildPageMetadata from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({ title: '顾问资料', fullTitle: '顾问资料 — 陈卓力', description: contentByLocale['zh-CN'].consultant.summary, path: '/zh-CN/consultant-profile', openGraph: { locale: 'zh_CN' } });
export default function Page() { return <ConsultantProfilePage locale="zh-CN" />; }
