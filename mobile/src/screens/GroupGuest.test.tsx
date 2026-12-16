import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { GuestReply, GuestReview } from './GroupGuest';
import { books, SavedReplies, store } from './GroupLogistics';
import { invitePreview, readInvite, remember } from './GroupPlan';

HTMLDialogElement.prototype.showModal = function () { this.open = true; };
HTMLDialogElement.prototype.close = function () { this.open = false; };

const plan = { id: 'dinner', title: 'Friday', cover: 1, guests: ['private'], reference: 'b'.repeat(24),
  when: '2099-01-01T12:00:00.000Z', pin: { name: 'Semma' }, hosting: true };
const link = invitePreview(plan, { room: plan.id, host: 'alex' });
const receipt = '#reply=~guest&ref=' + plan.reference + '&source=1234567890abcdef&schedule=0&version=0&revision=1&answer=Going&plus=1';

function review(hash = receipt) {
  remember('alex', plan);
  return render(<MemoryRouter initialEntries={['/groups/dinner' + hash]}><GuestReview owner="alex" plan={plan} /></MemoryRouter>);
}

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
});

it('lets an unsigned guest review their request, with no guest data in the link, and keeps a failed share private', async () => {
  const user = userEvent.setup();
  const share = vi.fn().mockRejectedValue(new Error('not available'));
  vi.stubGlobal('navigator', { clipboard: navigator.clipboard, share });
  const invite = readInvite(link)!;
  expect(invite.guests).toEqual([]);
  render(<MemoryRouter><GuestReply invite={invite} /></MemoryRouter>);
  await user.click(screen.getByText('Reply as a guest'));
  expect(screen.getByText('Review reply')).toBeDisabled();
  await user.click(screen.getByText('Going'));
  await user.click(screen.getByRole('checkbox'));
  await user.type(screen.getByLabelText('Your name'), 'Aya');
  await user.type(screen.getByLabelText('Message for the host'), 'Step-free?');
  await user.click(screen.getByText('Review reply'));
  expect(share).not.toHaveBeenCalled();
  await user.click(screen.getByText('Share reply'));
  expect(await navigator.clipboard.readText()).toBe('');
  await user.click(screen.getByText('Copy message'));
  const message = await navigator.clipboard.readText();
  const url = new URL(message.split('\n').at(-1)!);
  expect(message).toContain('Step-free?');
  expect(url.href).not.toMatch(/Aya|Step|private|join/);
  expect(url.pathname).toBe('/groups/dinner');
  expect(url.hash).toMatch(/^#reply=~guest&.*plus=1$/);
  expect(localStorage.length).toBe(0);
});

it('requires host attribution and rechecks revisions on confirmation', async () => {
  const user = userEvent.setup();
  review();
  expect(screen.queryByText('Record reply')).toBeNull();
  await user.type(screen.getByLabelText('Guest name'), 'Aya');
  store('alex', 'dinner', { jonah: { choice: 'Going', schedule: 0, plus: false } });
  await user.click(screen.getByText('Record reply'));
  expect(screen.getByRole('alert')).toHaveTextContent('Guest replies changed');
  await user.click(screen.getByText('Record reply'));
  const entries = books('alex').dinner;
  expect(entries.jonah.choice).toBe('Going');
  expect(entries['~1234567890abcdef']).toMatchObject({ guest: 'Aya', choice: 'Going', plus: true });
  expect(books('aya')).toEqual({});
});

it('prevents the same guest being counted twice across invitations', async () => {
  const user = userEvent.setup();
  store('alex', 'dinner', { '~someone': { guest: 'Aya', choice: 'Maybe', schedule: 0, plus: false } });
  review();
  await user.type(screen.getByLabelText('Guest name'), 'aya');
  expect(screen.queryByText('Record reply')).toBeNull();
  expect(screen.getByRole('alert')).toHaveTextContent('Already listed');
});

it.each(['ref=', 'source=', 'schedule=', 'version=', 'revision=', 'answer=', 'plus='])('rejects missing or altered %s', field => {
  review(receipt.replace(field, 'bad='));
  expect(screen.queryByLabelText('Guest name')).toBeNull();
  expect(screen.queryByText('Record reply')).toBeNull();
});

it('lets the host maintain a named response after the voting session ends', async () => {
  const user = userEvent.setup();
  store('alex', 'dinner', { '~guest': { guest: 'Dee', choice: 'Going', plus: true, schedule: 0 } });
  const changed = vi.fn();
  const view = render(<SavedReplies id="dinner" user="alex" onChange={changed} />);
  expect(screen.getByText('Saved RSVPs')).toBeVisible();
  await user.click(screen.getByText('Dee'));
  await user.click(screen.getByText('Count +1'));
  expect(books('alex').dinner['~guest'].counted).toBe(true);
  expect(changed).toHaveBeenCalledOnce();
  view.rerender(<SavedReplies id="dinner" user="alex" onChange={changed} />);
  await user.click(screen.getByText('Clear reply'));
  expect(books('alex').dinner).toEqual({});
});
