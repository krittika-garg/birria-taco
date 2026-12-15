import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { setSession } from './api/client';
import * as endpoints from './api/endpoints';
import { AppRoutes } from './App';
import { AuthProvider } from './auth/AuthContext';

vi.mock('./api/endpoints');
const mocked = vi.mocked(endpoints);

const open = (path: string) =>
  render(<AuthProvider><MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter></AuthProvider>);

beforeEach(() => {
  vi.resetAllMocks();
  setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' });
  mocked.getTasteQuiz.mockReturnValue(new Promise(() => {}));
  mocked.getTasteProfile.mockResolvedValue({
    cuisines: [], mean: null, ranked: 0, quiz: null, overrides: {}, restrictions: { diet: [], allergies: [] },
  });
  mocked.listRestaurants.mockResolvedValue([]);
  mocked.getRankings.mockResolvedValue([]);
});

it.each(['/onboarding', '/onboarding/'])('has no tab bar during the quiz (%s)', (path) => {
  open(path);
  expect(screen.getByRole('heading', { name: 'Taste quiz' })).toBeInTheDocument();
  expect(screen.queryByRole('navigation', { name: 'Main' })).toBeNull();
});

it('has the tab bar and the quiz reminder on My list', async () => {
  open('/list');
  expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  expect(await screen.findByText('Finish your taste quiz')).toBeInTheDocument();
});
