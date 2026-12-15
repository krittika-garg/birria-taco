import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { QuizCard } from './QuizCard';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const profile: endpoints.TasteProfile = {
  cuisines: [], mean: null, ranked: 0, quiz: null, overrides: {}, restrictions: { diet: [], allergies: [] },
};
const as = (username: string) => setSession({ username, accessToken: 'a', refreshToken: 'r' });
const renderCard = () => render(<MemoryRouter><QuizCard /></MemoryRouter>);

beforeEach(() => {
  vi.resetAllMocks();
  as('anu');
  mocked.getTasteProfile.mockResolvedValue(profile);
});

it('links to the quiz when it was never taken', async () => {
  renderCard();
  expect(await screen.findByText('Finish your taste quiz')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Take the quiz' })).toHaveAttribute('href', '/onboarding');
});

it('stays dismissed for that user only', async () => {
  const { unmount } = renderCard();
  await userEvent.click(await screen.findByRole('button', { name: 'Dismiss' }));
  expect(screen.queryByText('Finish your taste quiz')).toBeNull();
  unmount();

  const again = renderCard();
  expect(mocked.getTasteProfile).toHaveBeenCalledTimes(1);
  expect(again.container).toBeEmptyDOMElement();
  again.unmount();

  as('dan');
  renderCard();
  expect(await screen.findByText('Finish your taste quiz')).toBeInTheDocument();
});

it.each([
  ['the quiz was taken', () => mocked.getTasteProfile.mockResolvedValue({ ...profile, quiz: { type: 'BSAN', words: [], takenAt: 'x' } })],
  ['the profile can’t be loaded', () => mocked.getTasteProfile.mockRejectedValue(new Error('Network down'))],
])('is hidden when %s', async (_, arrange) => {
  arrange();
  const { container } = renderCard();
  await waitFor(() => expect(mocked.getTasteProfile).toHaveBeenCalled());
  await Promise.resolve();
  expect(container).toBeEmptyDOMElement();
});
