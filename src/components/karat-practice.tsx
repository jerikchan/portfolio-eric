'use client';

import { useId, useState } from 'react';
import { formatKaratStudyCard, starSteps, type KaratProject, type KaratQuestion } from '@/lib/karat-practice';
import { karatCopy } from '@/resources/karat-practice-copy';
import type { Locale } from '@/resources/resume-projects';

type Copy = (typeof karatCopy)[Locale];
type Mode = 'study' | 'practice';
type AvailableProject = KaratProject & { title: string };

const buttonClass = 'min-h-10 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-surface-raised disabled:opacity-50';
const modeButtonClass = `${buttonClass} aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground`;
const selectClass = 'min-h-10 min-w-0 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground';
const listClass = 'list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground';

function QuestionCard({ question, project, copy, mode }: {
  question: KaratQuestion;
  project: AvailableProject;
  copy: Copy;
  mode: Mode;
}) {
  const [revealed, setRevealed] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'copied' | 'copyError' | null>(null);
  const answerId = useId();
  const showAnswer = mode === 'study' || revealed;
  const { star } = question;

  async function copyCard() {
    try {
      await navigator.clipboard.writeText(formatKaratStudyCard(question));
      setCopyStatus('copied');
    } catch {
      setCopyStatus('copyError');
    }
  }

  return (
    <div className="space-y-4 rounded-xl border border-border bg-background p-4 sm:p-5">
      <div>
        <p className="mb-2 text-sm text-muted-foreground">{project.title}</p>
        <h3 lang="en" className="text-lg font-semibold leading-snug">{question.question}</h3>
        <ul className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
          {question.topics.map((topic) => <li key={topic} className="rounded-full bg-surface-raised px-2 py-1">{copy.topics[topic]}</li>)}
        </ul>
      </div>

      {mode === 'practice' && (
        <button type="button" className={buttonClass} aria-expanded={showAnswer} aria-controls={answerId} onClick={() => {
          setRevealed(!revealed);
          setCopyStatus(null);
        }}>
          {showAnswer ? copy.hide : copy.show}
        </button>
      )}

      <div id={answerId} hidden={!showAnswer} className="space-y-4">
        {showAnswer && <>
          {question.needsConfirmation && (
            <div className="space-y-2 rounded-lg border border-border bg-surface-raised p-3">
              <h4 lang="en" className="text-sm font-semibold">Needs Confirmation</h4>
              <ul lang="zh-CN" className={listClass}>{question.needsConfirmation.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          )}

          <section>
            <h4 className="text-sm font-semibold">{copy.quick}</h4>
            <p lang="en" className="mt-2 whitespace-pre-line leading-relaxed">{question.quickAnswer}</p>
          </section>
          <section>
            <h4 className="text-sm font-semibold">{copy.full}</h4>
            <p lang="en" className="mt-2 whitespace-pre-line leading-relaxed">{question.fullAnswer}</p>
          </section>

          <details className="rounded-lg border border-border bg-surface px-3 py-2">
            <summary className="cursor-pointer py-1 text-sm font-medium">{copy.details}</summary>
            <div className="space-y-4 pt-3">
              <section>
                <h4 className="mb-1 text-sm font-semibold">{copy.explanation}</h4>
                <p lang="zh-CN" className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{question.explanationZh}</p>
              </section>
              {star && <section>
                <h4 className="mb-1 text-sm font-semibold">{copy.star}</h4>
                <dl className="grid gap-2 text-sm sm:grid-cols-[auto_1fr]">
                  {starSteps.map((step) => <div className="contents" key={step}>
                    <dt className="font-medium">{copy.starSteps[step]}</dt>
                    <dd lang="en" className="text-muted-foreground">{star[step]}</dd>
                  </div>)}
                </dl>
              </section>}
              <section>
                <h4 className="mb-1 text-sm font-semibold">{copy.talkingPoints}</h4>
                <ul lang="en" className={listClass}>{question.talkingPoints.map((point) => <li key={point}>{point}</li>)}</ul>
              </section>
              <section>
                <h4 className="mb-1 text-sm font-semibold">{copy.followUps}</h4>
                <ul lang="en" className={listClass}>{question.followUps.map((followUp) => <li key={followUp}>{followUp}</li>)}</ul>
              </section>
              <section>
                <h4 className="mb-1 text-sm font-semibold">{copy.vocabulary}</h4>
                <dl className="grid gap-2 text-sm sm:grid-cols-[auto_1fr]">
                  {question.vocabulary.map(({ term, meaningZh }) => <div className="contents" key={term}>
                    <dt lang="en" className="font-medium">{term}</dt>
                    <dd lang="zh-CN" className="text-muted-foreground">{meaningZh}</dd>
                  </div>)}
                </dl>
              </section>
              <section>
                <h4 className="mb-1 text-sm font-semibold">{copy.sources}</h4>
                <ul className={`${listClass} wrap-anywhere font-mono`}>{project.sources.map((source) => <li key={source}>{source}</li>)}</ul>
              </section>
            </div>
          </details>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className={buttonClass} onClick={copyCard}>{copy.copy}</button>
            <span role="status" className="text-sm text-muted-foreground">{copyStatus && copy[copyStatus]}</span>
          </div>
        </>}
      </div>
    </div>
  );
}

export default function KaratPractice({ projects, locale, filterProjects, className }: {
  projects: AvailableProject[];
  locale: Locale;
  filterProjects: boolean;
  className?: string;
}) {
  const copy = karatCopy[locale];
  const headingId = useId();
  const [mode, setMode] = useState<Mode>('study');
  const [projectSlug, setProjectSlug] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const entries = projects
    .filter((project) => !projectSlug || project.slug === projectSlug)
    .flatMap((project) => project.questions.map((question) => ({ project, question })));
  const current = entries[questionIndex];

  if (!current) return null;

  return (
    <section id="karat-practice" aria-labelledby={headingId} className={`scroll-mt-24 space-y-4 rounded-xl border border-border bg-surface p-4 sm:p-6 ${className ?? ''}`}>
      <h2 id={headingId} className="text-xl font-semibold tracking-tight">{copy.title}</h2>
      <div role="group" aria-label={copy.mode} className="flex flex-wrap gap-2">
        <button type="button" className={modeButtonClass} aria-pressed={mode === 'study'} onClick={() => setMode('study')}>{copy.study}</button>
        <button type="button" className={modeButtonClass} aria-pressed={mode === 'practice'} onClick={() => setMode('practice')}>{copy.practice}</button>
      </div>

      <div className={`grid gap-3 ${filterProjects ? 'sm:grid-cols-[1fr_2fr]' : ''}`}>
        {filterProjects && <label className="grid min-w-0 gap-1 text-sm font-medium">
          {copy.project}
          <select className={selectClass} value={projectSlug} onChange={(event) => {
            setProjectSlug(event.currentTarget.value);
            setQuestionIndex(0);
          }}>
            <option value="">{copy.allProjects}</option>
            {projects.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
          </select>
        </label>}
        <label className="grid min-w-0 gap-1 text-sm font-medium">
          {copy.question}
          <select className={selectClass} lang="en" value={questionIndex} onChange={(event) => setQuestionIndex(Number(event.currentTarget.value))}>
            {entries.map(({ project, question }, index) => <option key={`${project.slug}/${question.id}`} value={index}>{index + 1}. {question.question}</option>)}
          </select>
        </label>
      </div>

      <QuestionCard key={`${mode}/${projectSlug}/${current.project.slug}/${current.question.id}`} {...current} copy={copy} mode={mode} />

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={buttonClass} disabled={questionIndex === 0} onClick={() => setQuestionIndex(questionIndex - 1)}>{copy.previous}</button>
        <button type="button" className={buttonClass} disabled={questionIndex === entries.length - 1} onClick={() => setQuestionIndex(questionIndex + 1)}>{copy.next}</button>
      </div>
    </section>
  );
}
