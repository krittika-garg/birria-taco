import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as endpoints from '../api/endpoints';
import { List } from './List';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const base = { city: 'New York', cuisine: 'Mexican', notes: '', rating: null };
const ranking = { bucket: 'liked' as const, ranked_at: '2026-12-01T00:00:00+00:00' };

beforeEach(() => {
  vi.resetAllMocks();
  // jsdom has no modal dialogs.
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
  mocked.listRestaurants.mockResolvedValue([
    { ...base, _id: 'r1', name: 'Birria Corner' },
    { ...base, _id: 'r2', name: 'Joo Ok' },
    { ...base, _id: 'r3', name: 'La Esquinita' },
    { ...base, _id: 'r4', name: 'Cosme', status: 'want_to_try' },
  ]);
  mocked.getRankings.mockResolvedValue([
    { ...ranking, restaurant_id: 'r2', score: 7.1 },
    { ...ranking, restaurant_id: 'r3', score: 9.7 },
  ]);
});

const renderList = () => render(<MemoryRouter><List /></MemoryRouter>);

describe('List', () => {
  it('orders ranked places by score, apart from the ones still to rank', async () => {
    renderList();
    const ranked = within(await screen.findByRole('region', { name: 'Ranked' })).getAllByRole('listitem');
    expect(ranked.map((row) => row.textContent)).toEqual([
      expect.stringMatching(/Number 1La Esquinita.*9\.7/), expect.stringMatching(/Number 2Joo Ok.*7\.1/),
    ]);
    expect(screen.getByRole('link', { name: 'Rank Birria Corner' })).toHaveAttribute('href', '/rank?id=r1');
  });

  it("keeps a place's rank number while searching", async () => {
    renderList();
    await screen.findByText('Joo Ok');
    await userEvent.type(screen.getByLabelText('Search restaurants'), 'joo');
    expect(screen.queryByText('La Esquinita')).not.toBeInTheDocument();
    expect(screen.getByRole('listitem')).toHaveTextContent('Number 2Joo Ok');
  });

  it('shows want-to-try places on their own tab', async () => {
    renderList();
    await screen.findByText('Joo Ok');
    expect(screen.queryByText('Cosme')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('radio', { name: 'Want to try (1)' }));
    expect(screen.getByText('Cosme')).toBeInTheDocument();
    expect(screen.queryByText('Joo Ok')).not.toBeInTheDocument();
  });

  it('adds a place, then closes the sheet and reloads', async () => {
    mocked.addRestaurant.mockResolvedValue({ ...base, _id: 'r5', name: 'Lucali' });
    renderList();
    await screen.findByText('Joo Ok');
    await userEvent.click(screen.getByRole('button', { name: 'Add a place' }));
    await userEvent.type(screen.getByLabelText('Name'), 'Lucali');
    await userEvent.click(screen.getByRole('radio', { name: 'Want to try' }));
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(mocked.addRestaurant).toHaveBeenCalledWith({ name: 'Lucali', city: 'New York', cuisine: '', status: 'want_to_try' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(mocked.listRestaurants).toHaveBeenCalledTimes(2);
    expect(await screen.findByRole('radio', { name: 'Want to try (1)' })).toBeChecked();
  });

  it('offers a retry when loading fails', async () => {
    mocked.listRestaurants.mockRejectedValueOnce(new Error('Network down'));
    renderList();
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Joo Ok')).toBeInTheDocument();
  });
});
