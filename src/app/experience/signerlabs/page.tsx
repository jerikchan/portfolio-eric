import type { Metadata } from 'next';
import SignerlabsPage from '@/components/signerlabs-page';
import { contentByLocale } from '@/resources/content';
import buildPageMetadata from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({ title: 'Signerlabs Projects', fullTitle: 'Signerlabs Projects — Zhuoli Chen', description: contentByLocale.en.signerlabs.intro, path: '/experience/signerlabs' });
export default function Page() { return <SignerlabsPage locale="en" />; }
