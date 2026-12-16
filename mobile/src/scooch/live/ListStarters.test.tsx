import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { getVenue, type Restaurant, type Venue } from '../../api/endpoints';
import { ListStarters } from './ListStarters';

vi.mock('../../api/endpoints');
const places: Restaurant[] = ['Rice', 'Rice', 'Soup'].map((name, i) => ({
  name, _id: String(i), venue_id: i ? String(i) : null, city: 'NYC', cuisine: '', rating: null, notes: '',
}));

it('preselects unique saved names and leaves ambiguous branches for review', async () => {
  const edit = vi.fn();
  const user = userEvent.setup();
  render(<ListStarters places={places} edit={edit} />);
  await user.click(screen.getByText('Paste a list'));
  await user.type(screen.getByRole('textbox'), 'Soup{Enter}SOUP{Enter}Rice{Enter}Unknown');
  expect(screen.getByText(/Choose a branch/)).toHaveTextContent('Rice');
  expect(screen.getByText(/Not in your lists/)).toHaveTextContent('Unknown');
  await user.click(screen.getByText(/Review list/));
  expect(edit).toHaveBeenCalledWith(['2']);
  expect(getVenue).not.toHaveBeenCalled();
});

it('groups only linked places and offers retry on a partial failure', async () => {
  const edit = vi.fn();
  const user = userEvent.setup();
  vi.mocked(getVenue).mockResolvedValueOnce({ id: '1', neighborhood: { name: 'Belmont', borough: 'Bronx' } } as Venue)
    .mockRejectedValueOnce(new Error('Offline'));
  render(<ListStarters places={places} edit={edit} />);
  await user.click(screen.getByText('By neighborhood'));
  expect(await screen.findByText(/Try again/)).toBeVisible();
  expect(getVenue).toHaveBeenCalledTimes(2);
  await user.click(screen.getByText('Belmont, Bronx'));
  expect(edit).toHaveBeenCalledWith(['1']);
});

it('groups unique places only when their owner explicitly adds an occasion', async () => {
  const { withOccasions } = await import('./Collections');
  const tagged = { id: 'a', name: 'Midtown', occasion: 'With friends', ids: ['1','2'] };
  const untitled = { id: 'b', name: 'With friends', ids: ['3'] };
  const second = { ...tagged, id: 'c', ids: ['2', '4'] };
  const groups = withOccasions([tagged, untitled, second, { ...tagged, guide: '#guide=…', ids: ['5'] }]);
  expect(groups).toEqual([{ id: 'occasion-With friends', name: 'For friends', ids: ['1','2','4'] }, tagged, untitled, second]);
});
