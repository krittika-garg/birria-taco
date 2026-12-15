import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { setSession } from '../../api/client';
import * as api from '../../api/endpoints';
import { AuthProvider } from '../../auth/AuthContext';
import { People } from './People';

vi.mock('../../api/endpoints');

beforeEach(() => {
  setSession({ username: 'main', accessToken: 'a', refreshToken: 'r' });
  vi.mocked(api.getFollowers).mockResolvedValue(['amy']);
  vi.mocked(api.getFollowing).mockImplementation(async name => name === 'main' ? ['lou'] : ['ben', 'kay', 'dan', 'zoe']);
  vi.mocked(api.getSimilarity).mockResolvedValue({ method: 'none', score: 0, overlap: 0 });
});

function friends(entry = '/friends') {
  render(<AuthProvider><MemoryRouter initialEntries={[entry]}><People /></MemoryRouter></AuthProvider>);
}

it('makes more than three suggestions reachable without a follow', async () => {
  const user = userEvent.setup();
  friends();
  await user.click(await screen.findByText('See all'));
  expect(screen.getByText('@zoe')).toBeVisible();
  await user.click(screen.getByText('Show fewer'));
  expect(screen.queryByText('@zoe')).toBeNull();
  expect(api.follow).not.toHaveBeenCalled();
});

it('keeps external handles out of Followers until the diner widens the search', async () => {
  const user = userEvent.setup();
  friends('/friends?tab=followers&q=kay');
  await user.click(await screen.findByText('Search all people'));
  expect(screen.getByLabelText('Username to follow')).toHaveValue('kay');
  await user.click(await screen.findByText('@kay'));
  await screen.findByRole('button', { name: 'Follow' });
  await user.click(await screen.findByLabelText('Back'));
  await user.click(await screen.findByLabelText('Clear username'));
  await user.click(await screen.findByLabelText('Remove kay from recent people'));
  expect(screen.queryByText('Recent')).toBeNull();
  expect(api.follow).not.toHaveBeenCalled();
});
