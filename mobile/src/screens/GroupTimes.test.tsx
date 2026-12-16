import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setSession } from '../api/client';
import { AuthProvider } from '../auth/AuthContext';
import { invitePreview, readInvite, type Plan } from './GroupPlan';
import { PollRoom, readAvailability } from './GroupTimes';

const times = [1, 2, 3].map(day => new Date(Date.now() + day * 86400000).toISOString());
const source = 'abcdef12'.repeat(2);
const plan: Plan = {
  id: 'dinner', title: 'Friday table', when: times[2], times, guests: ['private'], cover: 0,
  hosting: true, seats: 4, revision: 2, pin: { name: 'Semma' }, reference: 'a'.repeat(24),
};
const receipt = (revision = 1, slots = times[0]) => '#reply=~times&ref=' + plan.reference +
  '&version=2&source=' + source + '&revision=' + revision + '&times=' + encodeURIComponent(slots);
const sender = { host: 'dani', room: plan.id };

describe('Finding a time', () => {
  beforeEach(() => setSession({ username: 'dani', accessToken: 'a', refreshToken: 'r' }));
  it('sends only the ordered options, never the guest list, limits or earlier answers', () => {
    const hash = invitePreview({ ...plan, availability: [{ guest: 'Avery', times, revision: 1, source }] }, sender);
    expect(atob(hash.slice(6))).not.toMatch(/private|Avery|seats/);
    expect(readInvite(hash)).toMatchObject({ times, handoff: sender, guests: [] });
    expect(readInvite(invitePreview({ ...plan, times: undefined }, sender))?.times).toBeUndefined();
  });
  it('does not downgrade a corrupt poll to a fixed last date', () => {
    for (const options of [[times[2]], [times[2], times[2]], [times[1], times[0], times[2]], times.slice(0, 2), ['oops', ...times]]) {
      expect(readInvite(invitePreview({ ...plan, times: options }, sender))).toBeUndefined();
    }
    expect(readInvite(invitePreview(plan))).toBeUndefined();
  });
  it('requires one current poll, source and explicit valid answer', () => {
    expect(readAvailability(plan, receipt(1, 'none'))).toMatchObject({ times: [] });
    expect(readAvailability(plan, receipt(1, '?' + times[0]))).toMatchObject({ times: ['?' + times[0]] });
    for (const hash of [receipt(1, times[0] + ',?' + times[0]), receipt(1, ''), receipt(0), receipt(1, 'other'), receipt(1, [times[0], times[0]].join(',')),
      receipt() + '&times=none', receipt().replace('version=2', 'version=1'), receipt().replace(source, 'bad')]) {
      expect(readAvailability(plan, hash)).toBeTypeOf('string');
    }
  });
  it('never silently imports an old or removed reply, even following a repeated choice', () => {
    const answer = { source, revision: 3, times, guest: 'Sam' };
    const saved = { ...plan, availability: [answer] };
    expect(readAvailability(saved, receipt(2))).toMatch(/newer/);
    expect(readAvailability(saved, receipt(3, times.join(',')))).toMatch(/already/);
    expect(readAvailability(saved, receipt(3))).toMatch(/Conflicting/);
    expect(readAvailability(saved, receipt(4, times.join(',')))).toMatchObject({ previous: answer });
    expect(readAvailability({ ...plan, availability: [{ ...answer, removed: true }] }, receipt(3))).toMatch(/removed/);
  });
  it('requires a sender and explicit retry on local failure before acknowledging', () => {
    const save = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
    render(<AuthProvider><MemoryRouter initialEntries={['/groups/dinner' + receipt()]}>
      <PollRoom plan={plan} save={save} />
    </MemoryRouter></AuthProvider>);
    const button = screen.getByRole('button', { name: 'Record availability' });
    expect(button).toBeDisabled();
    fireEvent.change(screen.getByLabelText('Guest name'), { target: { value: 'Sam' } });
    fireEvent.click(button);
    expect(screen.getByRole('alert')).toHaveTextContent('Couldn’t save');
    expect(screen.getByLabelText('Guest name')).toHaveValue('Sam');
    fireEvent.click(button);
    expect(screen.getByRole('status')).toHaveTextContent('Availability saved');
    expect(save).toHaveBeenLastCalledWith({ ...plan, availability: [{ guest: 'Sam', source, revision: 1, times: [times[0]] }] });
  });
  it('does not convert a selection into attendance, travel or a booking', () => {
    const save = vi.fn().mockReturnValue(true);
    const availability = [{ source, revision: 2, times: [], guest: 'Sam' }];
    render(<AuthProvider><MemoryRouter><PollRoom plan={{ ...plan, availability }} save={save} /></MemoryRouter></AuthProvider>);
    expect(screen.queryByText(/Calendar|Directions|RSVPs|I ate here/)).not.toBeInTheDocument();
    const slot = screen.getAllByRole('button', { pressed: false })[1];
    fireEvent.click(slot);
    expect(screen.getByRole('status')).toHaveTextContent('Unavailable for this time: Sam');
    fireEvent.click(slot);
    expect(screen.queryByText('Confirm time')).not.toBeInTheDocument();
    expect(save).not.toHaveBeenCalled();
    fireEvent.click(slot);
    fireEvent.click(screen.getByText('Confirm time'));
    expect(save).toHaveBeenCalledWith({ ...plan, schedule: 1, availability: undefined, times: undefined, when: times[1] });
  });
});

it('carries a public dish and valid deadline, omitting private seat and booking records', () => {
  const replyBy = new Date(Date.now() + 3600000).toISOString();
  const proposal = { ...plan, replyBy, solo: true, pin: { name: 'Semma', venue: '123', dish: 'Dosa', saved: 'my-private-id' },
    reservation: { occasion: 'Surprise', request: 'Secret' } };
  const hash = invitePreview(proposal, sender);
  expect(atob(hash.slice(6))).not.toMatch(/my-private-id|Surprise|Secret|seats/);
  expect(readInvite(hash)).toMatchObject({ solo: true, replyBy, pin: { dish: 'Dosa' } });
  expect(readInvite(invitePreview({ ...proposal, replyBy: times[0] }, sender))).toBeUndefined();
});

it('shows the host named answers without disclosure and makes removal reversible', () => {
  const save = vi.fn().mockReturnValue(true);
  const guest = { source, revision: 2, times: [times[0], '?' + times[1]], guest: 'Sam' };
  const { container } = render(<AuthProvider><MemoryRouter>
    <PollRoom plan={{ ...plan, availability: [guest] }} save={save} />
  </MemoryRouter></AuthProvider>);
  expect(container.querySelector('details, summary')).toBeNull();
  expect(screen.getByText('Maybe: Sam')).toBeVisible();
  expect(screen.getByText('1 yes, 1 maybe')).toBeVisible();
  const remove = () => fireEvent.click(screen.getByRole('button', { name: 'Remove reply from Sam' }));
  remove();
  fireEvent.click(screen.getByText('Keep'));
  expect(save).not.toHaveBeenCalled();
  remove();
  fireEvent.click(screen.getByText('Confirm removal'));
  expect(save).toHaveBeenCalledWith({ ...plan, availability: [{ ...guest, guest: '', times: [], removed: true }] });
});

it('shows guests only time choices, even when host records exist locally', () => {
  const availability = [{ source, revision: 2, times: [times[0]], guest: 'Sam' }];
  render(<AuthProvider><MemoryRouter>
    <PollRoom plan={{ ...plan, hosting: false, availability, handoff: sender }} save={vi.fn()} />
  </MemoryRouter></AuthProvider>);
  expect(screen.getByRole('button', { name: 'Choose times' })).toBeVisible();
  expect(screen.queryByText(/Sam|Remove|Yes:|Confirm time/)).toBeNull();
});
