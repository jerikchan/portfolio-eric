export const karatTopics = [
  'overview',
  'responsibilities',
  'challenges',
  'problem-solving',
  'decisions',
  'trade-offs',
  'outcomes',
  'business-impact',
] as const;

export const starSteps = ['situation', 'task', 'action', 'result'] as const;

export type KaratTopic = (typeof karatTopics)[number];

type StarBreakdown = Record<(typeof starSteps)[number], string>;
type VocabularyEntry = { term: string; meaningZh: string };

export type KaratQuestion = {
  id: string;
  topics: KaratTopic[];
  question: string;
  explanationZh: string;
  quickAnswer: string;
  fullAnswer: string;
  star?: StarBreakdown;
  talkingPoints: string[];
  followUps: string[];
  vocabulary: VocabularyEntry[];
  needsConfirmation?: string[];
};

export type KaratProject = {
  slug: string;
  sources: string[];
  questions: KaratQuestion[];
};

export function formatKaratStudyCard(question: KaratQuestion): string {
  const bulletList = (items: string[]) => items.map((item) => `- ${item}`).join('\n');
  const star = question.star;
  return [
    question.question,
    question.needsConfirmation && `Needs Confirmation\n${bulletList(question.needsConfirmation)}`,
    `Quick Answer (20–40 seconds)\n${question.quickAnswer}`,
    `Full Answer (60–90 seconds)\n${question.fullAnswer}`,
    `Chinese Explanation\n${question.explanationZh}`,
    star && `STAR Breakdown\n${starSteps.map((step) => `${step[0].toUpperCase()}${step.slice(1)}: ${star[step]}`).join('\n')}`,
    `Key Talking Points\n${bulletList(question.talkingPoints)}`,
    `Follow-up Questions\n${bulletList(question.followUps)}`,
    `Technical Vocabulary\n${bulletList(question.vocabulary.map(({ term, meaningZh }) => `${term}: ${meaningZh}`))}`,
  ].filter(Boolean).join('\n\n');
}
