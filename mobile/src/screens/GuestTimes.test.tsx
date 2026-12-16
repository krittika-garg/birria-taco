import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import { GuestTimes } from './GuestTimes';

const times = ['2099-01-01T18:00:00.000Z', '2099-01-02T18:00:00.000Z'];
const invite = { times, when: times[1], title: 'Dinner', cover: 1, pin: { name: 'Diner' },
  revision: 2, guests: ['Private'], handoff: { room: 'supper', host: 'alex' }, reference: 'a'.repeat(24) };

afterEach(() => vi.unstubAllGlobals());

it('separates declined availability from an empty form and keeps a cancelled share private', async () => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
  const user = userEvent.setup();
  const writeText = vi.fn();
  const share = vi.fn().mockRejectedValue(new DOMException('Cancelled', 'AbortError'));
  vi.stubGlobal('navigator', { clipboard: { writeText }, share });
  render(<MemoryRouter><GuestTimes invite={invite} /></MemoryRouter>);
  await user.click(screen.getByText('Choose times'));
  const review = () => screen.getByRole('button', { name: 'Review availability' });
  await user.type(screen.getByLabelText('Your name'), 'Private Guest');
  expect(review()).toBeDisabled();
  await user.click(screen.getByText('None work'));
  await user.click(review());
  await user.click(screen.getByText('Share availability'));
  expect(writeText).not.toHaveBeenCalled();
  const payload = (i: number) => share.mock.calls[i][0].text.split('#reply=~times&')[1];
  expect(payload(0)).not.toContain('Private');
  expect(new URLSearchParams(payload(0)).get('times')).toBe('none');
  await user.click(screen.getByText('Edit choices'));
  const choices = screen.getAllByRole('button', { name: /^Yes / });
  await user.click(choices[1]); await user.click(choices[0]);
  expect(screen.getByText('None work')).toHaveAttribute('aria-pressed', 'false');
  await user.click(review());
  await user.click(screen.getByText('Share availability'));
  const next = new URLSearchParams(payload(1));
  expect(next.get('times')).toBe(times.join(','));
  expect(next.get('source')).toBe(new URLSearchParams(payload(0)).get('source'));
  expect(next.get('revision')).toBe('2');
  expect(next.get('version')).toBe('2');
  await user.click(screen.getByText('Edit choices'));
  await user.click(screen.getAllByRole('button', { name: /^Maybe / })[0]);
  await user.click(review());
  await user.click(screen.getByText('Share availability'));
  expect(new URLSearchParams(payload(2)).get('times')).toBe('?' + times[0] + ',' + times[1]);
});

it('does not offer a response after the last option has passed', () => {
  const expired = { ...invite, times: times.map(t => t.replace('2099', '2001')) };
  render(<MemoryRouter><GuestTimes invite={expired} /></MemoryRouter>);
  expect(screen.getByRole('status')).toHaveTextContent('passed');
  expect(screen.queryByRole('button')).toBeNull();
});
