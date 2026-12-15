import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { AuthProvider } from '../auth/AuthContext';
import { Groups } from './Groups';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const inMinutes = (m: number) => new Date(Date.now() + m * 60_000 + 30_000).toISOString();

const mine: endpoints.Group = { id: 'g1', host: 'anu', members: ['anu', 'dan'], inviteToken: 'tok1', expiresAt: inMinutes(42) };
const theirs: endpoints.Group = { id: 'g2', host: 'dan', members: ['dan', 'anu', 'matt'], inviteToken: 'tok2', expiresAt: inMinutes(90) };

function stubClipboard(writeText: ((text: string) => Promise<void>) | undefined) {
  Object.defineProperty(navigator, 'clipboard', {
    value: writeText ? { writeText } : undefined,
    configurable: true,
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' });
});

afterEach(() => stubClipboard(undefined));

const renderGroups = () =>
  render(<AuthProvider><MemoryRouter><Groups /></MemoryRouter></AuthProvider>);

describe('Groups', () => {
  it('opens the new live meal in one tap without creating anything on mount', async () => {
    mocked.listGroups.mockResolvedValue([]);
    mocked.createGroup.mockResolvedValue(mine);
    render(<AuthProvider><MemoryRouter initialEntries={['/groups']}>
      <Routes>
        <Route path="/groups" element={<Groups live />} />
        <Route path="/groups/g1" element={<p>New planning room</p>} />
      </Routes>
    </MemoryRouter></AuthProvider>);
    const plan = await screen.findByRole('button', { name: 'Plan a meal' });
    expect(mocked.createGroup).not.toHaveBeenCalled();
    await userEvent.click(plan);
    expect(await screen.findByText('New planning room')).toBeVisible();
    expect(mocked.createGroup).toHaveBeenCalledTimes(1);
  });

  it('lists active groups with host, members and time left', async () => {
    mocked.listGroups.mockResolvedValue([mine, theirs]);
    renderGroups();
    expect(screen.getByText('Loading your groups…')).toBeInTheDocument();
    const yours = await screen.findByRole('link', { name: /Your group/ });
    expect(yours).toHaveAttribute('href', '/groups/g1');
    expect(yours).toHaveTextContent('2 members · ends in 42m');
    const other = screen.getByRole('link', { name: /Hosted by dan/ });
    expect(other).toHaveAttribute('href', '/groups/g2');
    expect(other).toHaveTextContent('3 members · ends in 1h 30m');
  });

  it('says so when there are no groups', async () => {
    mocked.listGroups.mockResolvedValue([]);
    renderGroups();
    expect(await screen.findByText('No active groups. Start one and share the link.')).toBeInTheDocument();
  });

  it('shows an error and retries', async () => {
    mocked.listGroups.mockRejectedValueOnce(new Error('Network down')).mockResolvedValueOnce([mine]);
    renderGroups();
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(await screen.findByRole('link', { name: /Your group/ })).toBeInTheDocument();
    expect(mocked.listGroups).toHaveBeenCalledTimes(2);
  });

  it('starts a group and shows its invite link', async () => {
    mocked.listGroups.mockResolvedValue([]);
    mocked.createGroup.mockResolvedValue(mine);
    renderGroups();
    await screen.findByText(/No active groups/);
    await userEvent.click(screen.getByRole('button', { name: 'Start a group' }));
    expect(mocked.createGroup).toHaveBeenCalled();
    expect(await screen.findByLabelText('Invite link')).toHaveValue(`${window.location.origin}/join/tok1`);
    expect(screen.getByRole('link', { name: 'Open group' })).toHaveAttribute('href', '/groups/g1');
    expect(screen.getByRole('link', { name: /Your group/ })).toBeInTheDocument();
  });

  it('shows an error when starting a group fails', async () => {
    mocked.listGroups.mockResolvedValue([]);
    mocked.createGroup.mockRejectedValue(new Error('Too many groups'));
    renderGroups();
    await userEvent.click(screen.getByRole('button', { name: 'Start a group' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Too many groups');
  });

  async function openInvite() {
    mocked.listGroups.mockResolvedValue([]);
    mocked.createGroup.mockResolvedValue(mine);
    renderGroups();
    await userEvent.click(screen.getByRole('button', { name: 'Start a group' }));
    return screen.findByLabelText('Invite link');
  }

  it('copies the link with the clipboard API', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    await openInvite();
    stubClipboard(writeText);
    // fireEvent: userEvent.click would install its own clipboard stub.
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/join/tok1`);
    expect(await screen.findByText('Copied')).toBeInTheDocument();
  });

  it.each([
    ['missing', undefined],
    ['rejects', () => Promise.reject(new Error('Not allowed'))],
  ])('selects the link to copy by hand when the clipboard is %s', async (_, writeText) => {
    const input = (await openInvite()) as HTMLInputElement;
    stubClipboard(writeText);
    // fireEvent: userEvent.click would install its own clipboard stub.
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(await screen.findByText('Press and hold to copy')).toBeInTheDocument();
    expect(input).toHaveFocus();
    expect(input.selectionStart).toBe(0);
    expect(input.selectionEnd).toBe(input.value.length);
  });
});
