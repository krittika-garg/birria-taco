import { beforeEach, expect, it } from 'vitest';
import { setSession } from '../api/client';
import type { TasteQuiz } from '../api/endpoints';
import { clearProgress, loadProgress, saveProgress } from './quizProgress';

const question = (id: string, options = ['a', 'b']) => ({ id, text: id, options: options.map((o) => ({ id: o, text: o })) });
const quiz: TasteQuiz = { version: 1, questions: [question('q1'), question('q2')] };
const progress = { step: 1, answers: { q1: 'b' } };
const as = (username: string) => setSession({ username, accessToken: 'a', refreshToken: 'r' });

beforeEach(() => as('anu'));

it('restores what was saved, for that user only', () => {
  saveProgress(quiz, progress);
  as('dan');
  expect(loadProgress(quiz)).toBeNull();
  as('anu');
  expect(loadProgress(quiz)).toEqual(progress);
  clearProgress();
  expect(loadProgress(quiz)).toBeNull();
});

it.each([
  ['another question', [question('q1'), question('q3')]],
  ['a new question', [...quiz.questions, question('q3')]],
  ['a removed question', [question('q1')]],
  ['a removed answer', [question('q1', ['a']), question('q2')]],
])('drops answers that don’t fit: %s', (_, questions) => {
  saveProgress(quiz, progress);
  expect(loadProgress({ version: 2, questions })).toBeNull();
  expect(sessionStorage).toHaveLength(0);
});

it.each(['not json', 'null', '{}', '{"questionIds":["q1","q2"],"step":"x","answers":{}}'])('ignores %s', (raw) => {
  sessionStorage.setItem('crumb.quiz.anu', raw);
  expect(loadProgress(quiz)).toBeNull();
});

it('keeps the step inside the quiz', () => {
  saveProgress(quiz, { ...progress, step: 9 });
  expect(loadProgress(quiz)?.step).toBe(1);
});

it('does nothing when logged out', () => {
  setSession(null);
  saveProgress(quiz, progress);
  expect(sessionStorage).toHaveLength(0);
  expect(loadProgress(quiz)).toBeNull();
});
