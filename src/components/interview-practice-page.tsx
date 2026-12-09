import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from '@/lib/icons';
import InterviewPracticeMenu from '@/components/interview-practice-menu';
import type { InterviewTopicData } from '@/lib/interview-practice';
import {
  competencyDimensions,
  getAdjacentTopics,
  getGroupedTopics,
  interviewPracticeCopy,
  interviewTopics,
} from '@/resources/interview-practice';
import type { Locale } from '@/resources/resume-projects';

function InterviewPracticeShell({
  locale,
  activeSlug,
  children,
}: {
  locale: Locale;
  activeSlug?: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-16 lg:px-8" lang={locale}>
      <div className="lg:flex lg:items-start lg:gap-10">
        <InterviewPracticeMenu locale={locale} activeSlug={activeSlug} />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </main>
  );
}

export function InterviewPracticeIndexView({ locale }: { locale: Locale }) {
  const prefix = locale === 'en' ? '' : '/zh-CN';
  const copy = interviewPracticeCopy[locale];
  const groups = getGroupedTopics();

  return (
    <InterviewPracticeShell locale={locale}>
      <header className="mb-10 border-b border-border pb-8">
        <p className="mb-2 font-mono text-xs tracking-widest text-muted-foreground">{copy.eyebrow}</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.title}</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{copy.subtitle}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="rounded-md border border-border bg-surface-raised px-2.5 py-1">
            {copy.dimensionsCount(competencyDimensions.length)}
          </span>
          <span className="rounded-md border border-border bg-surface-raised px-2.5 py-1">
            {copy.topicsCount(interviewTopics.length)}
          </span>
        </div>
      </header>

      <div className="space-y-10">
        {groups.map(({ dimension, topics }) => (
          <section key={dimension.id} className="space-y-4">
            <div className="border-b border-border/70 pb-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs text-muted-foreground">{dimension.order}</span>
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {dimension.title[locale]}
                </h2>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {dimension.subtitle[locale]}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {topics.map((topic) => (
                <Link
                  key={topic.slug}
                  href={`${prefix}/interview-practice/${topic.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-5 transition-colors hover:border-foreground/40 hover:bg-surface-raised/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold leading-snug text-foreground group-hover:underline group-hover:underline-offset-4">
                        {topic.title[locale]}
                      </h3>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {topic.description[locale]}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {topic.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-surface-raised px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </InterviewPracticeShell>
  );
}

export function InterviewPracticeTopicView({
  locale,
  topic,
}: {
  locale: Locale;
  topic: InterviewTopicData;
}) {
  const prefix = locale === 'en' ? '' : '/zh-CN';
  const copy = interviewPracticeCopy[locale];
  const { previous, next } = getAdjacentTopics(topic.meta.slug);
  const Content = topic.Component;

  return (
    <InterviewPracticeShell locale={locale} activeSlug={topic.meta.slug}>
      <header className="mb-10 border-b border-border pb-8">
        <p className="mb-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
          {topic.dimension.order} · {topic.dimension.title[locale]}
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{topic.meta.title[locale]}</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">{topic.meta.description[locale]}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {topic.meta.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border bg-surface-raised px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <article className="prose prose-stone max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-headings:tracking-tight prose-a:text-foreground prose-li:my-1 prose-hr:border-border prose-code:rounded prose-code:bg-surface-raised prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.875em] prose-code:font-normal prose-code:before:content-none prose-code:after:content-none">
        <Content />
      </article>

      {(previous || next) && (
        <nav
          aria-label={copy.paginationAria}
          className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`${prefix}/interview-practice/${previous.slug}`}
              className="group flex flex-col rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/40 hover:bg-surface-raised/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <ArrowLeft className="h-3.5 w-3.5" />
                {copy.previousTopic}
              </span>
              <span className="mt-1.5 text-sm font-medium text-foreground group-hover:underline group-hover:underline-offset-4">
                {previous.title[locale]}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              href={`${prefix}/interview-practice/${next.slug}`}
              className="group flex flex-col items-end rounded-xl border border-border bg-surface p-4 text-right transition-colors hover:border-foreground/40 hover:bg-surface-raised/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                {copy.nextTopic}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1.5 text-sm font-medium text-foreground group-hover:underline group-hover:underline-offset-4">
                {next.title[locale]}
              </span>
            </Link>
          )}
        </nav>
      )}
    </InterviewPracticeShell>
  );
}

export default InterviewPracticeIndexView;
