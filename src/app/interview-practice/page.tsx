import type { Metadata } from 'next';
import InterviewPracticePage from '@/components/interview-practice-page';
import buildPageMetadata from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Interview Practice',
  fullTitle: 'Senior Full-Stack Interview Practice — Eric Chan',
  description: 'Interview preparation notes for senior full-stack engineering roles, including sample answers, technical follow-ups, project evidence, and English practice.',
  path: '/interview-practice',
});

export default function Page() { return <InterviewPracticePage locale="en" />; }
