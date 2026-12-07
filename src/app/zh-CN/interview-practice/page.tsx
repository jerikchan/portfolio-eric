import type { Metadata } from 'next';
import InterviewPracticePage from '@/components/interview-practice-page';
import buildPageMetadata from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: '面试准备',
  fullTitle: '高级全栈工程师面试准备 — Eric Chan',
  description: '高级全栈工程师岗位面试资料，包含示范回答、技术追问、项目举证建议和英语表达练习。',
  path: '/zh-CN/interview-practice',
  openGraph: { locale: 'zh_CN' },
});

export default function Page() { return <InterviewPracticePage locale="zh-CN" />; }
