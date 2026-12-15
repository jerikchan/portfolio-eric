import assert from 'node:assert/strict';
import test from 'node:test';
import { faiscoJiama } from '../content/karat-practice/faisco-jiama.ts';
import { funplus } from '../content/karat-practice/funplus.ts';
import { signerlabs } from '../content/karat-practice/signerlabs.ts';
import { visualEditor } from '../content/karat-practice/visual-editor.ts';
import { yiruo } from '../content/karat-practice/yiruo.ts';
import { resumeProjectsByLocale } from '../resources/resume-projects.ts';
import { starSteps } from './karat-practice.ts';

const projects = [visualEditor, ...faiscoJiama, ...funplus, ...signerlabs, ...yiruo];

test('each localized project has interview questions', () => {
  const slugsWithQuestions = projects.filter(({ questions }) => questions.length).map(({ slug }) => slug).sort();
  for (const localizedProjects of Object.values(resumeProjectsByLocale)) {
    assert.deepEqual(slugsWithQuestions, localizedProjects.map(({ slug }) => slug).sort());
  }
});

test('Chinese translations cover the complete English practice content', () => {
  const hasChinese = /\p{Script=Han}/u;

  for (const { slug, questions } of projects) {
    for (const question of questions) {
      const context = `${slug}/${question.id}`;

      for (const field of ['question', 'quickAnswer', 'fullAnswer']) {
        assert.match(question.zh[field], hasChinese, `${context}/${field}`);
      }

      assert.ok(question.explanationEn.trim(), context);
      for (const field of ['talkingPoints', 'followUps']) {
        assert.equal(question.zh[field].length, question[field].length, `${context}/${field}`);
        assert.ok(question.zh[field].every((item) => item.trim()), `${context}/${field}`);
      }
      assert.equal(Boolean(question.zh.star), Boolean(question.star), context);
      if (question.star) {
        for (const step of starSteps) assert.match(question.zh.star[step], hasChinese, `${context}/${step}`);
      }
      assert.equal(question.needsConfirmationEn?.length, question.needsConfirmation?.length, context);
      assert.ok(question.needsConfirmationEn?.every((item) => item.trim()) ?? true, context);
    }
  }
});
