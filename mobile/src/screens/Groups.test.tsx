import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { AuthProvider } from '../auth/AuthContext';
import { Groups } from './Groups';
import { Arrival, invitePreview, plans, readInvite, remember, type Plan } from './GroupPlan';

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
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
  });

  it('separates a place idea from the editable title and preserves the custom title when the place changes', async () => {
    mocked.listGroups.mockResolvedValue([]);
    render(<AuthProvider><MemoryRouter initialEntries={['/groups?plan=1&name=Zero+Otto+Nove+Trattoria']}>
      <Groups live />
    </MemoryRouter></AuthProvider>);
    const where = await screen.findByLabelText('Where');
    expect(where).toHaveValue('Zero Otto Nove Trattoria');
    const title = screen.getByLabelText('Meal name');
    expect(title).toHaveValue('Dinner');
    fireEvent.change(title, { target: { value: 'Our first dinner in the new neighborhood' } });
    fireEvent.change(where, { target: { value: 'A different place' } });
    expect(title).toHaveValue('Our first dinner in the new neighborhood');
    expect(mocked.createGroup).not.toHaveBeenCalled();
  });

  it('creates only on explicit confirmation and stores only the host’s draft details', async () => {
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
    expect(mocked.createGroup).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Create meal' })).toBeDisabled();
    await userEvent.type(screen.getByLabelText('Meal name'), 'Sunday brunch');
    await userEvent.click(screen.getByRole('button', { name: 'Create meal' }));
    expect(await screen.findByText('New planning room')).toBeVisible();
    expect(plans('anu')[0].title).toBe('Sunday brunch');
    expect(plans('dan')).toEqual([]);
    expect(JSON.stringify(plans('anu'))).not.toContain(mine.inviteToken);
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


describe('meal snapshots', () => {
  const plan: Plan = { id: 'g1', title: 'Dim sum 🥟', when: '2099-03-01T15:00:00.000Z', cover: 2,
    pin: { name: 'Jing Fong', saved: 'private-id' }, guests: ['anu', 'dan'] };

  it('shares only display fields and drops malformed previews', () => {
    const data = readInvite(invitePreview({ ...plan, winner: 'forged' }));
    expect(data).toEqual({ title: plan.title, when: plan.when, cover: 2, pin: { name: 'Jing Fong' }, guests: [] });
    expect(readInvite('#meal=broken%')).toBeUndefined();
    expect(readInvite(invitePreview({ ...plan, cover: -1 }))).toBeUndefined();
    expect(readInvite(invitePreview({ ...plan, when: 'bad' }))).toBeUndefined();
  });

  it('keeps local details available during a failed group list request', async () => {
    remember('anu', plan);
    mocked.listGroups.mockRejectedValue(new Error('Offline'));
    render(<AuthProvider><MemoryRouter><Groups live /></MemoryRouter></AuthProvider>);
    expect(await screen.findByText('Offline')).toBeVisible();
    expect(screen.getByText(plan.title)).toBeVisible();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeEnabled();
  });

  it('gives same-host rooms distinct labels without guessing a restaurant', async () => {
    localStorage.removeItem('scooch.plans.v1.anu');
    const solo = { ...mine, members: ['anu'] };
    mocked.listGroups.mockResolvedValue([{ ...solo, id: 'a12345' }, { ...solo, id: 'b54321' }]);
    render(<AuthProvider><MemoryRouter><Groups live /></MemoryRouter></AuthProvider>);
    expect(await screen.findByRole('link', { name: /Your table.*12345/ })).toHaveAttribute('href', '/groups/a12345');
    expect(screen.getByRole('link', { name: /Your table.*54321/ })).toHaveAttribute('href', '/groups/b54321');
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('keeps a future meal and calendar after voting expires, without a post action', async () => {
    remember('anu', plan);
    mocked.listGroups.mockResolvedValue([]);
    render(<AuthProvider><MemoryRouter><Groups live /></MemoryRouter></AuthProvider>);
    expect(await screen.findByText(plan.title)).toBeVisible();
    const calendar = screen.getByRole('link', { name: 'Calendar' });
    expect(calendar).toHaveAttribute('download', 'meal.ics');
    const file = decodeURIComponent(calendar.getAttribute('href')!);
    expect(file).toContain('DESCRIPTION:Suggested place: Jing Fong');
    expect(file).not.toContain('LOCATION:');
    expect(screen.queryByText('Log this meal')).toBeNull();
  });

  it('requires an explicit visited action to continue to posting', async () => {
    render(<MemoryRouter><Arrival name="Jing Fong" plan={{ ...plan, when: '2020-01-01T12:00:00Z' }} /></MemoryRouter>);
    expect(screen.queryByRole('link', { name: 'I ate here' })).toBeNull();
    await userEvent.click(screen.getByText('Log this meal'));
    expect(screen.getByRole('link', { name: 'I ate here' })).toHaveAttribute('href', '/post?name=Jing+Fong&saved=private-id');
  });
});

it('shares updated meeting logistics without the private checklist or a claim of a finalized vote', () => {
  const invite = invitePreview({ id: 'g1', title: 'Dinner', pin: { name: 'Semma', venue: '123', saved: 'private' },
    when: '2099-02-14T20:00:00.000Z', guests: ['alex'], note: 'By the door', fixed: true, cover: 2,
    winner: 'Forged', revision: 4, schedule: 2, hosting: true });
  const preview = readInvite(invite);
  expect(preview).toEqual({ title: 'Dinner', pin: { name: 'Semma', venue: '123' }, when: '2099-02-14T20:00:00.000Z',
    guests: [], note: 'By the door', fixed: true, cover: 2, revision: 4, schedule: 2 });
});
