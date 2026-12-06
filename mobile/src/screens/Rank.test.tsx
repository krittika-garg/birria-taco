import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as endpoints from '../api/endpoints';
import { Rank } from './Rank';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const birria = { _id: 'r1', name: 'Birria Corner', city: 'New York', cuisine: 'Mexican', notes: '', rating: null };
const esquinita = { _id: 'r2', name: 'La Esquinita', city: 'New York', cuisine: 'Mexican', notes: '', rating: null };

beforeEach(() => {
  vi.resetAllMocks();
  mocked.listRestaurants.mockResolvedValue([birria, esquinita]);
  mocked.getRankings.mockResolvedValue([
    { restaurant_id: 'r2', bucket: 'liked', ranked_at: '2026-12-01T00:00:00+00:00', score: 8.4 },
  ]);
});

const renderRank = (url = '/rank') =>
  render(<MemoryRouter initialEntries={[url]}><Rank /></MemoryRouter>);

describe('Rank', () => {
  it('lists only places that still need ranking', async () => {
    renderRank();
    expect(await screen.findByText('Birria Corner')).toBeInTheDocument();
    expect(screen.queryByText('La Esquinita')).not.toBeInTheDocument();
  });

  it('runs a comparison and shows where the place landed', async () => {
    mocked.startRanking.mockResolvedValue({ done: false, session_id: 's1', compare: esquinita });
    mocked.answerRanking.mockImplementation(async () => {
      mocked.getRankings.mockResolvedValue([
        { restaurant_id: 'r1', bucket: 'liked', ranked_at: '2026-12-06T00:00:00+00:00', score: 9.2 },
      ]);
      return { done: true, position: 0 };
    });
    const user = userEvent.setup();
    renderRank('/rank?id=r1');

    await user.click(await screen.findByRole('button', { name: 'Loved it' }));
    expect(mocked.startRanking).toHaveBeenCalledWith('r1', 'liked');

    await user.click(await screen.findByRole('button', { name: 'Birria Corner was better' }));
    expect(mocked.answerRanking).toHaveBeenCalledWith('s1', 'better');

    expect(await screen.findByText('Birria Corner lands at #1')).toBeInTheDocument();
    expect(await screen.findByText(/Score 9\.2/)).toBeInTheDocument();
  });

  it('starts over when the ranking session has expired', async () => {
    const { ApiError } = await import('../api/client');
    mocked.startRanking.mockResolvedValue({ done: false, session_id: 's1', compare: esquinita });
    mocked.answerRanking.mockRejectedValue(new ApiError(404, 'Ranking session not found or expired'));
    const user = userEvent.setup();
    renderRank('/rank?id=r1');

    await user.click(await screen.findByRole('button', { name: 'Loved it' }));
    await user.click(await screen.findByRole('button', { name: 'Same crumb, honestly' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/start that one again/);
  });
});
