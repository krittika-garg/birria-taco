import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import { Guestbook, forgetReplies } from './GroupLogistics';

HTMLDialogElement.prototype.showModal = function () { this.open = true; };
HTMLDialogElement.prototype.close = function () { this.open = false; };

const group = { id: 'g1', host: 'alex', members: ['alex', 'jonah'], inviteToken: 'secret', expiresAt: '2099-01-01T00:00:00.000Z' };
const renderRoom = (user: string, hash = '', schedule = 0) =>
  render(<MemoryRouter initialEntries={['/groups/g1' + hash]}>
    <Guestbook group={group} user={user} schedule={schedule} cover={1} faces={null}>{null}</Guestbook>
  </MemoryRouter>);

afterEach(() => {
  for (const user of group.members) localStorage.removeItem('scooch.replies.' + user);
});

it('hands a guest reply to the host without sharing the invite token or placing the note in the link', async () => {
  const user = userEvent.setup();
  const view = renderRoom('jonah');
  await user.click(screen.getByText('Reply to the host'));
  await user.click(screen.getByRole('button', { name: 'Going' }));
  await user.click(screen.getByLabelText('Request a plus one'));
  await user.type(screen.getByLabelText('Message to host'), 'A note for the chat');
  await user.click(screen.getByRole('button', { name: 'Share reply' }));
  const text = await navigator.clipboard.readText();
  const url = new URL(text.split('\n').at(-1)!);
  expect(url.hash).toContain('reply=jonah');
  expect(url.hash).not.toContain('note');
  expect(text).not.toContain('secret');
  expect(localStorage.getItem('scooch.replies.jonah')).not.toContain('note');
  expect(localStorage.getItem('scooch.replies.alex')).toBeNull();
  view.unmount();
  const host = renderRoom('alex', url.hash);
  expect(screen.getByText('0 of 1 RSVPs')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Record reply' }));
  expect(screen.getByText('1 of 1 RSVPs')).toBeVisible();
  expect(screen.queryByText('Record reply')).toBeNull();
  await user.click(screen.getByText('You’re hosting'));
  expect(screen.getByText(/Going with a \+1 request/)).toBeVisible();
  await user.click(screen.getByText(/Going with a \+1 request/));
  await user.click(screen.getByText('Count +1'));
  expect(screen.getByText(/Going with a \+1/)).toBeVisible();
  host.unmount();
  renderRoom('alex', '', 1);
  await user.click(screen.getByText('0 of 1 RSVPs'));
  expect(screen.getByText('Ask again')).toBeVisible();
});

it('lets the host correct or clear a reply, scoping names to the group', async () => {
  const user = userEvent.setup();
  renderRoom('alex');
  await user.click(screen.getByText('You’re hosting'));
  await user.click(screen.getByText('No reply'));
  const editor = within(screen.getByRole('group', { name: 'Response' }));
  await user.click(editor.getByText('Going'));
  await user.click(editor.getByText('Maybe'));
  expect(editor.getByText('Maybe')).toHaveAttribute('aria-pressed', 'true');
  expect(editor.getByText('Going')).toHaveAttribute('aria-pressed', 'false');
  await user.click(screen.getByText('Clear reply'));
  expect(screen.getByText('No reply')).toBeVisible();
  forgetReplies('alex', 'g1');
  expect(localStorage.getItem('scooch.replies.alex')).not.toContain('g1');
});

it.each([
  ['#reply=stranger&answer=Going', 'No matching guest'],
  ['#reply=alex&answer=Going', 'No matching guest'],
  ['#reply=jonah&answer=Unknown', 'No matching guest'],
  ['#reply=jonah&answer=Going&schedule=1', 'earlier plan'],
])('rejects stale or invalid replies %s', async (hash, reason) => {
  renderRoom('alex', hash);
  expect(screen.getByText(new RegExp(reason))).toBeVisible();
  expect(screen.queryByText('Record reply')).toBeNull();
  await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
  expect(screen.queryByText(new RegExp(reason))).toBeNull();
  expect(localStorage.getItem('scooch.replies.alex')).toBeNull();
});

it('compares updates, blocks duplicates and older links, including a removed plus one', async () => {
  const user = userEvent.setup();
  const link = (revision: number, plus = 0) =>
    '#reply=jonah&answer=Going&schedule=0&plus=' + plus + '&source=1122334455667788&revision=' + revision;
  const first = renderRoom('alex', link(1, 1));
  await user.click(screen.getByText('Record reply'));
  first.unmount();
  const update = renderRoom('alex', link(2));
  expect(screen.getByText('Going with a +1 request')).toBeVisible();
  expect(screen.getByText('Going')).toBeVisible();
  await user.click(screen.getByText('Replace reply'));
  update.unmount();
  for (const [hash, reason] of [
    [link(1, 1), /newer reply/], [link(2), /already recorded/], [link(2, 1), /conflicts/],
  ] as const) {
    const view = renderRoom('alex', hash);
    expect(screen.getByText(reason)).toBeVisible();
    expect(screen.queryByText(/Record reply|Replace reply/)).toBeNull();
    await user.click(screen.getByText('Dismiss'));
    expect(screen.getByText('1 of 1 RSVPs')).toBeVisible();
    view.unmount();
  }
  renderRoom('alex', '#reply=jonah&answer=Maybe&schedule=0');
  expect(screen.getByText('Replace reply')).toBeVisible();
  expect(screen.getByText('Going')).toBeVisible();
  expect(screen.getByText('Maybe')).toBeVisible();
});

it('confirms a repeated choice before rejecting a delayed change from the same guest device', async () => {
  const review = (answer: string, revision: number) => renderRoom('alex',
    '#reply=jonah&answer=' + answer + '&schedule=0&source=1122334455667788&revision=' + revision);
  const first = review('Going', 1);
  await userEvent.click(screen.getByText('Record reply'));
  first.unmount();
  const newer = review('Going', 3);
  await userEvent.click(screen.getByText('Confirm latest'));
  newer.unmount();
  review('Maybe', 2);
  expect(screen.getByText(/newer reply/)).toBeVisible();
  expect(screen.queryByText('Replace reply')).toBeNull();
});

it('filters waiting guests without counting the host and preserves the roster after a response', async () => {
  const user = userEvent.setup();
  renderRoom('alex');
  await user.click(screen.getByText('You’re hosting'));
  await user.click(screen.getByRole('button', { name: 'Waiting (1)' }));
  expect(screen.queryByText('@alex')).toBeNull();
  await user.click(screen.getByText('@jonah'));
  await user.click(screen.getByRole('button', { name: 'Going' }));
  await user.click(screen.getByText('Done'));
  expect(screen.getByRole('button', { name: 'Waiting (0)' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Going (1)' })).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByText('@alex')).toBeVisible();
});

it('discloses a solo invitation before a member considers extra seats', async () => {
  const user = userEvent.setup();
  render(<MemoryRouter><Guestbook group={group} user="jonah" solo cover={0} faces={null}>{null}</Guestbook></MemoryRouter>);
  await user.click(screen.getByText('Reply to the host'));
  await user.click(screen.getByRole('button', { name: 'Going' }));
  expect(screen.queryByLabelText('Request a plus one')).toBeNull();
  expect(screen.getByText('One seat per invitation.')).toBeVisible();
});
