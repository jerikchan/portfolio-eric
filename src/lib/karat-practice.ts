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

type KaratAnswer = {
  question: string;
  quickAnswer: string;
  fullAnswer: string;
  star?: StarBreakdown;
  talkingPoints: string[];
  followUps: string[];
};

export type KaratQuestion = KaratAnswer & {
  id: string;
  topics: KaratTopic[];
  zh: KaratAnswer;
  explanationEn: string;
  explanationZh: string;
  vocabulary: VocabularyEntry[];
  needsConfirmation?: string[];
  needsConfirmationEn?: string[];
};

export type KaratProject = {
  slug: string;
  sources: string[];
  questions: KaratQuestion[];
};
