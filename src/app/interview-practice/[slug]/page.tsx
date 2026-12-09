import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { InterviewPracticeTopicView } from '@/components/interview-practice-page';
import { getInterviewTopic, listInterviewTopics } from '@/lib/interview-practice';
import buildPageMetadata from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return listInterviewTopics().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = await getInterviewTopic(decodeURIComponent(slug), 'en');
  if (!topic) {
    return buildPageMetadata({
      title: 'Interview Practice',
      path: `/interview-practice/${slug}`,
    });
  }
  return buildPageMetadata({
    title: topic.meta.title.en,
    fullTitle: `${topic.meta.title.en} — Interview Practice`,
    description: topic.meta.description.en,
    path: `/interview-practice/${topic.meta.slug}`,
    openGraph: {
      type: 'article',
      section: topic.dimension.title.en,
      tags: topic.meta.tags,
    },
  });
}

export default async function InterviewPracticeTopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = await getInterviewTopic(decodeURIComponent(slug), 'en');
  if (!topic) {
    notFound();
  }
  return <InterviewPracticeTopicView locale="en" topic={topic} />;
}
