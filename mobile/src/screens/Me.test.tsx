import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getSession, setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { AuthProvider } from '../auth/AuthContext';
import { Me } from './Me';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const place = { _id: 'r1', name: 'Birria Corner', city: 'New York', cuisine: 'Mexican', notes: '', rating: null };

beforeEach(() => {
  vi.resetAllMocks();
  setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' });
  mocked.listRestaurants.mockResolvedValue([place, { ...place, _id: 'r2' }]);
  mocked.getFollowers.mockResolvedValue(['krisha']);
  mocked.getFollowing.mockResolvedValue(['dan', 'matt', 'sihan']);
});

const renderMe = () =>
  render(<AuthProvider><MemoryRouter><Me /></MemoryRouter></AuthProvider>);

const stat = (label: string) => screen.getByText(label).previousSibling?.textContent;

describe('Me', () => {
  it('shows real counts for places, followers and following', async () => {
    renderMe();
    await screen.findByText('3');
    expect(stat('places')).toBe('2');
    expect(stat('followers')).toBe('1');
    expect(stat('following')).toBe('3');
    expect(mocked.getFollowers).toHaveBeenCalledWith('anu');
  });

  it('logs out on every device', async () => {
    mocked.logoutAll.mockResolvedValue({ sessions_ended: 2 });
    renderMe();
    await userEvent.click(screen.getByRole('button', { name: 'Log out on every device' }));
    expect(mocked.logoutAll).toHaveBeenCalled();
    expect(getSession()).toBeNull();
  });

  it('stays logged in and says so if logging out everywhere fails', async () => {
    mocked.logoutAll.mockRejectedValue(new Error('Network down'));
    renderMe();
    await userEvent.click(screen.getByRole('button', { name: 'Log out on every device' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    expect(getSession()).not.toBeNull();
  });
});
