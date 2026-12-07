import type { Metadata } from 'next';
import ResumePage from '@/components/resume-page';
import { contentByLocale } from '@/resources/content';
import buildPageMetadata from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({ title: 'Resume', fullTitle: 'Resume — Zhuoli Chen', description: contentByLocale.en.resume.summary, path: '/resume' });
export default function Page() { return <ResumePage locale="en" />; }
