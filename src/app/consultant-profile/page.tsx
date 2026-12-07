import type { Metadata } from 'next';
import ConsultantProfilePage from '@/components/consultant-profile-page';
import { contentByLocale } from '@/resources/content';
import buildPageMetadata from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({ title: 'Consultant Profile', fullTitle: 'Consultant Profile — Zhuoli Chen', description: contentByLocale.en.consultant.summary, path: '/consultant-profile' });
export default function Page() { return <ConsultantProfilePage locale="en" />; }
