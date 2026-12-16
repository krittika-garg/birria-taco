import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import type { TasteProfile, TasteQuiz } from '../api/endpoints';
import { Onboarding } from './Onboarding';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const quiz: TasteQuiz = {
  version: 1,
  questions: [
    { id: 'q1', text: 'Friday night?', options: [{ id: 'a', text: 'Somewhere new' }, { id: 'b', text: 'An old favourite' }] },
    { id: 'q2', text: 'Heat?', options: [{ id: 'a', text: 'Bring it' }, { id: 'b', text: 'Mild please' }] },
    { id: 'q3', text: 'Table for?', options: [{ id: 'a', text: 'A crowd' }, { id: 'b', text: 'Just me' }] },
  ],
};

const profile: TasteProfile = {
  cuisines: [
    { cuisine: 'Thai', score: 8.1, source: 'quiz', ranked: 0 },
    { cuisine: 'Korean', score: 7.6, source: 'quiz', ranked: 0 },
    { cuisine: 'Mexican', score: 7.2, source: 'quiz', ranked: 0 },
    { cuisine: 'Pizza', score: 6, source: 'quiz', ranked: 0 },
  ],
  mean: null,
  ranked: 0,
  quiz: { type: 'BSAN', words: ['bold', 'social'], takenAt: '2026-12-13T00:00:00Z' },
  overrides: {},
  restrictions: { diet: [], allergies: [] },
};

const result = { type: 'BSAN', words: ['bold', 'social'], vector: { Thai: 8.1 } };

beforeEach(() => {
  vi.resetAllMocks();
  mocked.getTasteQuiz.mockResolvedValue(quiz);
  mocked.submitTasteQuiz.mockResolvedValue({ result, profile });
});

const renderQuiz = () =>
  render(
    <MemoryRouter initialEntries={['/onboarding']}>
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/list" element={<p>The list</p>} />
      </Routes>
    </MemoryRouter>,
  );

const pick = (name: string) => userEvent.click(screen.getByRole('button', { name }));

async function answerAll() {
  await pick('Somewhere new');
  await pick('Mild please');
  await pick('A crowd');
}

describe('Onboarding', () => {
  it('shows one question at a time with progress', async () => {
    renderQuiz();
    expect(screen.getByText('Loading the quiz…')).toBeInTheDocument();
    expect(await screen.findByText('Question 1 of 3')).toBeInTheDocument();
    expect(screen.getByText('Friday night?')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '1');
    await pick('Somewhere new');
    expect(screen.getByText('Question 2 of 3')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '2');
  });

  it('keeps the answer when going back', async () => {
    renderQuiz();
    await screen.findByText('Question 1 of 3');
    await pick('An old favourite');
    await pick('Back');
    expect(screen.getByText('Question 1 of 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'An old favourite' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Somewhere new' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('submits every answer and shows the result', async () => {
    renderQuiz();
    await screen.findByText('Question 1 of 3');
    await answerAll();
    expect(screen.getByText('Question 3 of 3')).toBeInTheDocument();
    await pick('See my result');
    expect(mocked.submitTasteQuiz).toHaveBeenCalledWith({ q1: 'a', q2: 'b', q3: 'a' });
    expect(await screen.findByRole('heading', { name: 'BSAN' })).toBeInTheDocument();
    expect(screen.getByText('bold · social')).toBeInTheDocument();
    const top = screen.getAllByRole('listitem').map((li) => li.textContent);
    expect(top.slice(0, 3)).toEqual(['Thai', 'Korean', 'Mexican']);
    expect(screen.queryByText('Pizza', { selector: 'li' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Save cuisines' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Done' }));
    expect(screen.getByText('The list')).toBeInTheDocument();
  });

  it('says so when there are no cuisine leanings yet', async () => {
    mocked.submitTasteQuiz.mockResolvedValue({ result, profile: { ...profile, cuisines: [] } });
    renderQuiz();
    await screen.findByText('Question 1 of 3');
    await answerAll();
    await pick('See my result');
    expect(await screen.findByText('No cuisine leanings yet')).toBeInTheDocument();
  });

  it('keeps the answers when submitting fails, then tries again', async () => {
    mocked.submitTasteQuiz.mockRejectedValueOnce(new Error('Server error'));
    renderQuiz();
    await screen.findByText('Question 1 of 3');
    await answerAll();
    await pick('See my result');
    expect(await screen.findByRole('alert')).toHaveTextContent('Server error');
    expect(screen.getByRole('button', { name: 'A crowd' })).toHaveAttribute('aria-pressed', 'true');
    await pick('Try again');
    expect(mocked.submitTasteQuiz).toHaveBeenCalledTimes(2);
    expect(mocked.submitTasteQuiz).toHaveBeenLastCalledWith({ q1: 'a', q2: 'b', q3: 'a' });
    expect(await screen.findByRole('heading', { name: 'BSAN' })).toBeInTheDocument();
  });

  it('skips to the list without saving anything', async () => {
    renderQuiz();
    await screen.findByText('Question 1 of 3');
    await userEvent.click(screen.getByRole('link', { name: 'Skip' }));
    expect(screen.getByText('The list')).toBeInTheDocument();
    expect(mocked.submitTasteQuiz).not.toHaveBeenCalled();
  });

  describe('leaving and coming back', () => {
    beforeEach(() => setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' }));

    async function answerTwoAndLeave() {
      const { unmount } = renderQuiz();
      await screen.findByText('Question 1 of 3');
      await pick('Somewhere new');
      await pick('Mild please');
      await pick('Back');
      unmount();
    }

    it('restores the step and the answers', async () => {
      await answerTwoAndLeave();
      renderQuiz();
      expect(await screen.findByText('Question 2 of 3')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Mild please' })).toHaveAttribute('aria-pressed', 'true');
      await pick('Mild please');
      await pick('A crowd');
      await pick('See my result');
      expect(mocked.submitTasteQuiz).toHaveBeenCalledWith({ q1: 'a', q2: 'b', q3: 'a' });
      await screen.findByRole('heading', { name: 'BSAN' });
      expect(sessionStorage).toHaveLength(0);
    });

    it('starts over after Skip', async () => {
      await answerTwoAndLeave();
      const { unmount } = renderQuiz();
      await screen.findByText('Question 2 of 3');
      await userEvent.click(screen.getByRole('link', { name: 'Skip' }));
      unmount();
      renderQuiz();
      expect(await screen.findByText('Question 1 of 3')).toBeInTheDocument();
    });

    it('starts over when the questions changed', async () => {
      await answerTwoAndLeave();
      mocked.getTasteQuiz.mockResolvedValue({ version: 2, questions: [...quiz.questions].reverse() });
      renderQuiz();
      expect(await screen.findByText('Question 1 of 3')).toBeInTheDocument();
      expect(screen.queryByRole('button', { pressed: true })).toBeNull();
    });

    it('keeps the answers when submitting fails', async () => {
      mocked.submitTasteQuiz.mockRejectedValue(new Error('Server error'));
      const { unmount } = renderQuiz();
      await screen.findByText('Question 1 of 3');
      await answerAll();
      await pick('See my result');
      await screen.findByRole('alert');
      unmount();
      renderQuiz();
      expect(await screen.findByRole('button', { name: 'A crowd' })).toHaveAttribute('aria-pressed', 'true');
    });
  });

  it('shows a load error and retries', async () => {
    mocked.getTasteQuiz.mockRejectedValueOnce(new Error('Network down'));
    renderQuiz();
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    await pick('Retry');
    expect(await screen.findByText('Question 1 of 3')).toBeInTheDocument();
  });

  it('handles an empty quiz', async () => {
    mocked.getTasteQuiz.mockResolvedValue({ version: 1, questions: [] });
    renderQuiz();
    expect(await screen.findByText('No quiz available')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Continue' }));
    expect(screen.getByText('The list')).toBeInTheDocument();
  });
});
