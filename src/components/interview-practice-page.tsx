import Link from 'next/link';
import InterviewPracticeNotes from '@/content/interview-practice.mdx';
import type { Locale } from '@/resources/resume-projects';

export default function InterviewPracticePage({ locale }: { locale: Locale }) {
  const prefix = locale === 'en' ? '' : '/zh-CN';
  const title = locale === 'en' ? 'Senior Full-Stack Interview Practice' : '高级全栈工程师面试准备';
  const back = locale === 'en' ? 'Back to resume' : '返回简历';

  return <main className="mx-auto max-w-3xl px-6 py-16 md:py-24" lang={locale}>
    <Link href={`${prefix}/resume`} className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">← {back}</Link>
    <header className="mb-10 mt-10 border-b border-border pb-8">
      <p className="mb-2 font-mono text-xs tracking-widest text-muted-foreground">ERIC CHAN · INTERVIEW NOTES</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        {locale === 'en'
          ? 'A practice guide with sample answers, technical follow-ups, project evidence, and English notes.'
          : '包含示范回答、技术追问、项目举证建议和英语表达笔记的练习资料。'}
      </p>
    </header>
    <article className="prose prose-stone max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-foreground prose-li:my-1">
      <InterviewPracticeNotes />
    </article>
  </main>;
}
