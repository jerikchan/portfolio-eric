import { karatProjects } from '@/content/karat-practice';
import { starSteps } from '@/lib/karat-practice';
import { karatCopy } from '@/resources/karat-practice-copy';
import type { Locale } from '@/resources/resume-projects';

export default function KaratPracticeSection({ locale, slug }: { locale: Locale; slug: string }) {
  const project = karatProjects.find((item) => item.slug === slug);
  if (!project) return null;

  const isChinese = locale === 'zh-CN';
  const copy = karatCopy[locale];

  return (
    <section id="karat-practice" aria-labelledby="karat-heading" className="mt-12 scroll-mt-24 border-t border-border pt-4">
      <h2 id="karat-heading">{copy.title}</h2>
      {project.questions.map((question) => {
        const answer = isChinese ? question.zh : question;
        const confirmation = isChinese ? question.needsConfirmation : question.needsConfirmationEn;
        const { star } = answer;

        return (
          <section key={question.id} aria-labelledby={`karat-${question.id}`} className="my-8 border-b border-border pb-4">
            <h3 id={`karat-${question.id}`}>{answer.question}</h3>
            {isChinese && <p lang="en">{question.question}</p>}
            <p>{isChinese ? question.explanationZh : question.explanationEn}</p>

            <h4>{copy.quick}</h4>
            {isChinese && <p>{answer.quickAnswer}</p>}
            <p lang="en">{question.quickAnswer}</p>

            <h4>{copy.full}</h4>
            {isChinese && <p>{answer.fullAnswer}</p>}
            <p lang="en">{question.fullAnswer}</p>

            {star && <>
              <h4>{copy.star}</h4>
              <dl>
                {starSteps.map((step) => <div key={step}>
                  <dt>{copy.starSteps[step]}</dt>
                  <dd>{star[step]}</dd>
                </div>)}
              </dl>
            </>}

            <h4>{copy.talkingPoints}</h4>
            <ul>{answer.talkingPoints.map((point) => <li key={point}>{point}</li>)}</ul>

            <h4>{copy.followUps}</h4>
            <ul>{answer.followUps.map((followUp, index) => (
              <li key={followUp}>
                {followUp}
                {isChinese && <span lang="en" className="block">{question.followUps[index]}</span>}
              </li>
            ))}</ul>

            <h4>{copy.vocabulary}</h4>
            <dl>
              {question.vocabulary.map(({ term, meaningZh }) => <div key={term}>
                <dt lang="en">{term}</dt><dd lang="zh-CN">{meaningZh}</dd>
              </div>)}
            </dl>

            {confirmation && <>
              <h4>{copy.confirmation}</h4>
              <ul>{confirmation.map((item) => <li key={item}>{item}</li>)}</ul>
            </>}
          </section>
        );
      })}
      <h3>{copy.sources}</h3>
      <ul>{project.sources.map((source) => <li key={source}><code className="wrap-anywhere">{source}</code></li>)}</ul>
    </section>
  );
}
