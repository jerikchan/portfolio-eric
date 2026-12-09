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
  const topic = await getInterviewTopic(decodeURIComponent(slug), 'zh-CN');
  if (!topic) {
    return buildPageMetadata({
      title: '面试准备',
      path: `/zh-CN/interview-practice/${slug}`,
      openGraph: { locale: 'zh_CN' },
    });
  }
  return buildPageMetadata({
    title: topic.meta.title['zh-CN'],
    fullTitle: `${topic.meta.title['zh-CN']} — 高级全栈面试资料库`,
    description: topic.meta.description['zh-CN'],
    path: `/zh-CN/interview-practice/${topic.meta.slug}`,
    openGraph: {
      type: 'article',
      locale: 'zh_CN',
      section: topic.dimension.title['zh-CN'],
      tags: topic.meta.tags,
    },
  });
}

export default async function ZhInterviewPracticeTopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = await getInterviewTopic(decodeURIComponent(slug), 'zh-CN');
  if (!topic) {
    notFound();
  }
  return <InterviewPracticeTopicView locale="zh-CN" topic={topic} />;
}
