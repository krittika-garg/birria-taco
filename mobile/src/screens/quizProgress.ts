import { getSession } from '../api/client';
import type { TasteQuiz } from '../api/endpoints';

/**
 * The unfinished taste quiz, kept for this browser tab so leaving the quiz
 * doesn't lose the answers. Keyed by username: accounts never share it.
 */
export interface QuizProgress {
  step: number;
  answers: Record<string, string>;
}

const keyFor = (username: string) => `crumb.quiz.${username}`;

/** Forget the progress of username, by default whoever is logged in. */
export function clearProgress(username = getSession()?.username): void {
  if (username === undefined) return;
  try {
    sessionStorage.removeItem(keyFor(username));
  } catch {
    // No storage: nothing was saved.
  }
}

export function saveProgress(quiz: TasteQuiz, progress: QuizProgress): void {
  const username = getSession()?.username;
  if (username === undefined) return;
  try {
    const questionIds = quiz.questions.map((q) => q.id);
    sessionStorage.setItem(keyFor(username), JSON.stringify({ questionIds, ...progress }));
  } catch {
    // Private mode or storage full: the answers just won't survive leaving.
  }
}

/** The saved progress, or null (and forgotten) when it doesn't fit quiz's questions and options. */
export function loadProgress(quiz: TasteQuiz): QuizProgress | null {
  const username = getSession()?.username;
  if (username === undefined) return null;
  try {
    const raw = sessionStorage.getItem(keyFor(username));
    if (raw === null) return null;
    const { questionIds, step, answers } = JSON.parse(raw) as QuizProgress & { questionIds: string[] };
    const options = new Map(quiz.questions.map((q) => [q.id, q.options.map((o) => o.id)]));
    const fits =
      JSON.stringify(questionIds) === JSON.stringify([...options.keys()]) &&
      Number.isInteger(step) &&
      Object.entries(answers).every(([id, option]) => options.get(id)?.includes(option));
    if (fits) return { step: Math.min(Math.max(step, 0), quiz.questions.length - 1), answers };
  } catch {
    // Unreadable: start over.
  }
  clearProgress(username);
  return null;
}
