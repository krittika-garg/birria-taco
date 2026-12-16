import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { AuthProvider } from '../auth/AuthContext';
import * as postStore from '../scooch/live/postStore';
import { Groups } from './Groups';
import { drafts } from './GroupDrafts';
import { DinnerTools, ShareChange } from './GroupDinner';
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

afterEach(() => {
  stubClipboard(undefined);
  for (const draft of drafts('anu')) localStorage.removeItem(draft.key);
});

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
    expect(yours).toHaveTextContent('2 membersEnds in 42m');
    const other = screen.getByRole('link', { name: /Hosted by dan/ });
    expect(other).toHaveAttribute('href', '/groups/g2');
    expect(other).toHaveTextContent('3 membersEnds in 1h 30m');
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
    const visits = vi.spyOn(postStore, 'getPosts').mockResolvedValue([]);
    render(<AuthProvider><MemoryRouter><Arrival name="Jing Fong" plan={{ ...plan, when: '2020-01-01T12:00:00Z' }} /></MemoryRouter></AuthProvider>);
    expect(screen.queryByRole('link', { name: 'I ate here' })).toBeNull();
    await userEvent.click(await screen.findByText('Log this meal'));
    visits.mockRestore();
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

describe('the host’s table', () => {
  const dinner: Plan = {
    id: 'g1', title: 'Friday dinner', when: '2099-03-01T15:00:00.000Z', pin: { name: 'Semma', saved: 'private' },
    cover: 0, fixed: true, guests: ['person'], reference: '0123456789abcdef01234567', hosting: true,
  };

  it('includes a note only by choice and never puts the roster, private IDs or a booking in the update', async () => {
    const user = userEvent.setup();
    render(<AuthProvider><MemoryRouter><ShareChange plan={{ ...dinner, note: 'Door on the left', table: 6 }} /></MemoryRouter></AuthProvider>);
    await user.click(screen.getByText('Share update'));
    await user.click(screen.getByText('Share link'));
    const link = (await navigator.clipboard.readText()).split('\n').at(-1)!;
    expect(link).toContain('/join/update#meal=');
    const preview = readInvite(new URL(link).hash);
    expect(preview?.reference).toBe(dinner.reference);
    expect(preview?.note).toBeUndefined();
    expect(preview?.guests).toEqual([]);
    expect(preview?.pin.saved).toBeUndefined();
    expect(preview?.table).toBeUndefined();
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByText('Share link'));
    const withNote = (await navigator.clipboard.readText()).split('\n').at(-1)!;
    expect(readInvite(new URL(withNote).hash)?.note).toBe('Door on the left');
  });

  it('uses Going plus the host, keeping maybe and requested seats out of the count', async () => {
    const user = userEvent.setup();
    localStorage.setItem('scooch.replies.anu', JSON.stringify({
      g1: { dan: { choice: 'Going', plus: true, schedule: 0 }, jon: { choice: 'Maybe', schedule: 0 } },
    }));
    const save = vi.fn(() => true);
    render(<AuthProvider><MemoryRouter><DinnerTools plan={dinner} name="Semma" save={save} /></MemoryRouter></AuthProvider>);
    await user.click(screen.getByText('Get a table'));
    expect(screen.getByText(/1 extra seat requested/)).toBeVisible();
    await user.click(screen.getByText('I booked it'));
    expect(screen.getByText('2 seats')).toBeVisible();
    await user.click(screen.getByLabelText('Add seat'));
    expect(save).not.toHaveBeenCalled();
    await user.click(screen.getByText('Save booking note'));
    expect(save).toHaveBeenCalledWith({ ...dinner, table: 3 });
    localStorage.removeItem('scooch.replies.anu');
  });

  it('counts approved seats for current replies and excludes earlier requests', async () => {
    const user = userEvent.setup();
    const choice = { choice: 'Going', plus: true, counted: true, schedule: 0 };
    localStorage.setItem('scooch.replies.anu', JSON.stringify({
      g1: { '~guest': { ...choice, guest: 'Sam' }, previous: { ...choice, schedule: 1 } },
    }));
    render(<AuthProvider><MemoryRouter><DinnerTools plan={dinner} name="Semma" save={() => true} /></MemoryRouter></AuthProvider>);
    await user.click(screen.getByText('Get a table'));
    await user.click(screen.getByText('I booked it'));
    expect(screen.getByText('3 seats')).toBeVisible();
    localStorage.removeItem('scooch.replies.anu');
  });

  it('moves to the chosen street and clears a previous booking without mutating a server decision', async () => {
    const user = userEvent.setup();
    const save = vi.fn(() => true);
    mocked.searchVenues.mockResolvedValue(['East', 'West'].map(id => ({
      id, name: 'Thai Diner', address: id + ' Street', location: { lat: 40, lon: -74 },
      cuisine: 'Thai', neighborhood: null, distanceKm: null,
    })));
    render(<AuthProvider><MemoryRouter><DinnerTools plan={{ ...dinner, winner: 'Semma', table: 4 }} name="Semma" save={save} /></MemoryRouter></AuthProvider>);
    await user.click(screen.getByText('Booked for 4'));
    await user.click(screen.getByText('No table'));
    await user.click(screen.getByText('Change time or place'));
    const entry = screen.getByLabelText('New place');
    await user.clear(entry);
    await user.type(entry, 'Thai Diner');
    await user.click(await screen.findByText('West Street'));
    await user.click(screen.getByText('Save new plan'));
    expect(save).toHaveBeenCalledWith(expect.objectContaining({
      pin: { name: 'Thai Diner', venue: 'West' }, schedule: 1, moved: true, winner: undefined, table: undefined,
    }));
    expect(mocked.decide).not.toHaveBeenCalled();
  });
});

it('retries a branch lookup and compares the street even when the restaurant name is unchanged', async () => {
  const user = userEvent.setup();
  const plan: Plan = { id: 'g1', title: 'Birthday', when: '2099-03-01T15:00:00.000Z',
    pin: { name: 'Cafe', venue: 'East' }, cover: 0, fixed: true, guests: [], hosting: true, table: 5 };
  const save = vi.fn(() => true);
  mocked.searchVenues.mockRejectedValueOnce(new Error('Offline')).mockResolvedValue(['East', 'West'].map(id => ({
    id, name: 'Cafe', address: id + ' Street', location: { lat: 40, lon: -74 },
    cuisine: null, neighborhood: null, distanceKm: null,
  })));
  render(<AuthProvider><MemoryRouter>
    <DinnerTools plan={plan} name="Cafe" save={save} address="East Street" />
  </MemoryRouter></AuthProvider>);
  await user.click(screen.getByText('Booked for 5'));
  await user.click(screen.getByText('Change branch'));
  expect(await screen.findByText('Couldn’t load addresses.')).toBeVisible();
  expect(screen.queryByText('No other branch found.')).toBeNull();
  await user.click(screen.getByText('Retry'));
  expect(screen.getByText('Save new plan')).toBeDisabled();
  await user.click(await screen.findByText('West Street'));
  await user.click(screen.getByText('Save new plan'));
  expect(save).toHaveBeenCalledWith(expect.objectContaining({
    pin: { name: 'Cafe', venue: 'West' }, table: undefined, schedule: 1, moved: true,
  }));
});

it('makes an overnight meal about logging the visit, with no navigation or invitation prompts', async () => {
  const visits = vi.spyOn(postStore, 'getPosts').mockResolvedValue([]);
  const plan: Plan = { id: 'g1', title: 'Birthday', when: '2020-03-01T15:00:00.000Z',
    pin: { name: 'Cafe' }, cover: 0, fixed: true, guests: [], hosting: true };
  render(<AuthProvider><MemoryRouter><Arrival name="Cafe" plan={plan} /></MemoryRouter></AuthProvider>);
  expect(await screen.findByText('Log this meal')).toBeVisible();
  expect(screen.getByText('Plan again')).toBeVisible();
  expect(screen.queryByText(/Directions|Calendar|Share details|Running late/)).toBeNull();
  visits.mockRestore();
});

it('resumes just this account’s unsent meal with changed guests, selected dish and exact branch', async () => {
  mocked.listGroups.mockResolvedValue([]);
  mocked.getFollowing.mockResolvedValue(['maya', 'dan']);
  mocked.getVenue.mockResolvedValue({ id: 'v2', name: 'Cafe', address: '20 East St', cuisine: null,
    neighborhood: null, distanceKm: null, location: { lat: 40, lon: -74 } });
  const start = render(<AuthProvider><MemoryRouter initialEntries={[{
    pathname: '/groups', search: '?plan=1&venue=v2&name=Cafe&guest=maya',
    state: { companions: ['maya', '@anu'], dish: 'Margherita' },
  }]}><Groups live /></MemoryRouter></AuthProvider>);
  await userEvent.click(await screen.findByText('Who to invite'));
  await userEvent.click(await screen.findByLabelText('@maya'));
  await userEvent.click(screen.getByLabelText('@dan'));
  await userEvent.click(screen.getByText('Done'));
  await userEvent.type(screen.getByLabelText('Note for guests'), 'Window');
  start.unmount();
  expect(drafts('anu')).toMatchObject([{ pin: { name: 'Cafe', venue: 'v2', dish: 'Margherita' }, guests: ['dan'] }]);
  expect(drafts('dan')).toEqual([]);
  render(<AuthProvider><MemoryRouter><Groups live /></MemoryRouter></AuthProvider>);
  await userEvent.click(await screen.findByText('Cafe'));
  expect(await screen.findByText('20 East St')).toBeVisible();
  expect(screen.getByLabelText('Note for guests')).toHaveValue('Window');
  expect(screen.getByText('Margherita')).toBeVisible();
  await userEvent.clear(screen.getByLabelText('Where'));
  expect(screen.queryByText('Margherita')).toBeNull();
  expect(mocked.createGroup).not.toHaveBeenCalled();
  await userEvent.click(screen.getByLabelText('Close'));
  await userEvent.click(screen.getByText('Discard'));
  expect(drafts('anu')).toEqual([]);
});

it('keeps both private drafts when an interrupted editor finds newer changes', async () => {
  mocked.listGroups.mockResolvedValue([]);
  render(<AuthProvider><MemoryRouter><Groups live /></MemoryRouter></AuthProvider>);
  await userEvent.click(await screen.findByText('Plan a meal'));
  await userEvent.type(screen.getByLabelText('Meal name'), 'Mine');
  const [draft] = drafts('anu');
  localStorage.setItem(draft.key, JSON.stringify({ ...draft, title: 'Other tab' }));
  await userEvent.type(screen.getByLabelText('Meal name'), '!');
  await screen.findByText(/Draft changed elsewhere/);
  await userEvent.click(screen.getByLabelText('Close'));
  await userEvent.click(screen.getByText('Save a copy'));
  expect(drafts('anu').map(d => d.title).sort()).toEqual(['Mine!', 'Other tab']);
  expect(mocked.createGroup).not.toHaveBeenCalled();
});
