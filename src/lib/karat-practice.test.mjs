import assert from 'node:assert/strict';
import test from 'node:test';
import { formatKaratStudyCard } from './karat-practice.ts';

const question = {
  id: 'fixture',
  topics: ['outcomes'],
  question: 'How would you measure a search experience?',
  explanationZh: '说明如何验证搜索体验。',
  quickAnswer: 'I would start with response time and query completion.',
  fullAnswer: 'I would define the start and end events first, then check results across device types.',
  talkingPoints: ['Define the start and end events.'],
  followUps: ['How would you account for device performance?'],
  vocabulary: [{ term: 'latency', meaningZh: '延迟' }],
};

test('a copied study card includes the spoken answers, bilingual notes, and follow-ups', () => {
  assert.equal(formatKaratStudyCard(question), `How would you measure a search experience?

Quick Answer (20–40 seconds)
I would start with response time and query completion.

Full Answer (60–90 seconds)
I would define the start and end events first, then check results across device types.

Chinese Explanation
说明如何验证搜索体验。

Key Talking Points
- Define the start and end events.

Follow-up Questions
- How would you account for device performance?

Technical Vocabulary
- latency: 延迟`);
});

test('a copied card keeps confirmation notes and each STAR step with the answers', () => {
  const card = formatKaratStudyCard({
    ...question,
    needsConfirmation: ['Baseline latency needs confirmation.'],
    star: {
      situation: 'People used different devices.',
      task: 'Define a fair way to compare search latency.',
      action: 'Group device types before comparing the timings.',
      result: 'The outcome still needs confirmation.',
    },
  });

  assert.ok(card.includes('Needs Confirmation\n- Baseline latency needs confirmation.\n\nQuick Answer'));
  assert.ok(card.includes(`STAR Breakdown
Situation: People used different devices.
Task: Define a fair way to compare search latency.
Action: Group device types before comparing the timings.
Result: The outcome still needs confirmation.`));
});
