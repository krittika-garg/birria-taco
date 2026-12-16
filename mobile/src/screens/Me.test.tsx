import { render, screen, waitFor } from '@testing-library/react';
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
  mocked.getBadges.mockResolvedValue([]);
  mocked.getNoteCount.mockResolvedValue(5);
  mocked.getTasteProfile.mockResolvedValue({
    cuisines: [], mean: null, ranked: 0, quiz: null, overrides: {}, restrictions: { diet: [], allergies: [] },
  });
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

  it('follows a username and lists it', async () => {
    mocked.getFollowing.mockResolvedValue([]);
    mocked.follow.mockResolvedValue({});
    renderMe();
    await userEvent.type(await screen.findByLabelText('Username to follow'), ' dan ');
    await userEvent.click(screen.getByRole('button', { name: 'Follow' }));
    expect(mocked.follow).toHaveBeenCalledWith('dan');
    expect(await screen.findByText('@dan')).toBeInTheDocument();
    expect(stat('following')).toBe('1');
  });

  it('shows the server error for an unknown username', async () => {
    mocked.follow.mockRejectedValue(new Error('User not found'));
    renderMe();
    await userEvent.type(await screen.findByLabelText('Username to follow'), 'nobody');
    await userEvent.click(screen.getByRole('button', { name: 'Follow' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('User not found');
    expect(screen.queryByText('@nobody')).not.toBeInTheDocument();
  });

  it('unfollows a friend', async () => {
    mocked.unfollow.mockResolvedValue({});
    renderMe();
    await userEvent.click(await screen.findByRole('button', { name: 'Unfollow matt' }));
    expect(mocked.unfollow).toHaveBeenCalledWith('matt');
    await waitFor(() => expect(screen.queryByText('@matt')).not.toBeInTheDocument());
    expect(stat('following')).toBe('2');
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

  it('forgets unfinished quiz answers on logging out, unless that fails', async () => {
    const start = () => sessionStorage.setItem('crumb.quiz.anu', '{}');
    start();
    mocked.logoutAll.mockRejectedValueOnce(new Error('Network down'));
    mocked.logout.mockResolvedValue({});
    renderMe();
    await userEvent.click(screen.getByRole('button', { name: 'Log out on every device' }));
    await screen.findByRole('alert');
    expect(sessionStorage).toHaveLength(1);
    await userEvent.click(screen.getByRole('button', { name: 'Log out on every device' }));
    expect(sessionStorage).toHaveLength(0);

    start();
    setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' });
    await userEvent.click(screen.getByRole('button', { name: 'Log out' }));
    expect(sessionStorage).toHaveLength(0);
  });

  it('reminds you of the taste quiz', async () => {
    renderMe();
    expect(await screen.findByText('Finish your taste quiz')).toBeInTheDocument();
  });

  it('shows the note count', async () => {
    renderMe();
    await screen.findByText('5');
    expect(stat('notes')).toBe('5');
    expect(mocked.getNoteCount).toHaveBeenCalledWith('anu');
  });

  it('still shows the other stats when the note count fails', async () => {
    mocked.getNoteCount.mockRejectedValue(new Error('Network down'));
    renderMe();
    await screen.findByText('3');
    expect(stat('places')).toBe('2');
    expect(stat('followers')).toBe('1');
    expect(stat('notes')).toBe('–');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('links to Taste & diet', () => {
    renderMe();
    expect(screen.getByRole('link', { name: 'Taste & diet' })).toHaveAttribute('href', '/me/taste');
  });
});
