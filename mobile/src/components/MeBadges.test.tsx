import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as endpoints from '../api/endpoints';
import type { Badge } from '../api/endpoints';
import { MeBadges } from './MeBadges';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const badge = (over: Partial<Badge>): Badge => ({
  id: 'first_ranking',
  label: 'First ranking',
  earned: false,
  progress: 0,
  target: 1,
  earnedAt: null,
  ...over,
});

beforeEach(() => {
  vi.resetAllMocks();
});

const tile = (label: string) => screen.getByText(label).closest('li') as HTMLElement;

describe('MeBadges', () => {
  it('shows an earned badge with its date, without shifting a day', async () => {
    mocked.getBadges.mockResolvedValue([
      badge({ earned: true, progress: 1, earnedAt: '2026-03-14' }),
      badge({ id: 'ranked_10', label: 'Ranked 10', earned: true, progress: 10, target: 10, earnedAt: '2026-01-01' }),
      badge({ id: 'spice_tier', label: 'Spice tier', earned: true, progress: 1, earnedAt: null }),
    ]);
    render(<MeBadges username="anu" />);
    expect(await screen.findByText('Earned Mar 14, 2026')).toBeInTheDocument();
    expect(within(tile('Ranked 10')).getByText('Earned Jan 1, 2026')).toBeInTheDocument();
    expect(within(tile('Spice tier')).getByText('Earned')).toBeInTheDocument();
    expect(screen.getByText('3 of 3 earned')).toBeInTheDocument();
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    expect(mocked.getBadges).toHaveBeenCalledWith('anu');
  });

  it('shows a locked badge with a progress bar', async () => {
    mocked.getBadges.mockResolvedValue([
      badge({ earned: true, progress: 1, earnedAt: '2026-03-14' }),
      badge({ id: 'ranked_10', label: 'Ranked 10', progress: 3, target: 10 }),
    ]);
    render(<MeBadges username="anu" />);
    const bar = await screen.findByRole('progressbar', { name: 'Ranked 10 progress' });
    expect(bar).toHaveAttribute('value', '3');
    expect(bar).toHaveAttribute('max', '10');
    expect(within(tile('Ranked 10')).getByText('3 / 10')).toBeInTheDocument();
    expect(tile('Ranked 10')).toHaveClass('badge-tile', 'locked');
    expect(screen.getByText('1 of 2 earned')).toBeInTheDocument();
    expect(screen.queryByText(/No badges yet/)).not.toBeInTheDocument();
  });

  it('shows Taste twin as percentages', async () => {
    mocked.getBadges.mockResolvedValue([
      badge({ id: 'taste_twin', label: 'Taste twin', progress: 0.45, target: 0.6 }),
    ]);
    render(<MeBadges username="anu" />);
    expect(await screen.findByText('45% / 60% match')).toBeInTheDocument();
  });

  it('keeps a badge earned when its progress has dropped', async () => {
    mocked.getBadges.mockResolvedValue([
      badge({ id: 'ranked_10', label: 'Ranked 10', earned: true, progress: 7, target: 10, earnedAt: '2026-02-02' }),
    ]);
    render(<MeBadges username="anu" />);
    expect(await screen.findByText('Earned Feb 2, 2026')).toBeInTheDocument();
    expect(tile('Ranked 10')).not.toHaveClass('locked');
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    expect(screen.queryByText('7 / 10')).not.toBeInTheDocument();
  });

  it('shows every tile locked and a hint when nothing is earned', async () => {
    mocked.getBadges.mockResolvedValue([
      badge({}),
      badge({ id: 'ranked_10', label: 'Ranked 10', target: 10 }),
    ]);
    render(<MeBadges username="anu" />);
    expect(await screen.findByText('No badges yet. Rank your first place to start.')).toBeInTheDocument();
    expect(screen.getByText('0 of 2 earned')).toBeInTheDocument();
    expect(screen.getAllByRole('progressbar')).toHaveLength(2);
    expect(screen.getByText('0 / 10')).toBeInTheDocument();
  });

  it('shows an error inside the section', async () => {
    mocked.getBadges.mockRejectedValue(new Error('Network down'));
    render(<MeBadges username="anu" />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    expect(screen.getByRole('heading', { name: 'Badges' })).toBeInTheDocument();
  });

  it('shows loading until the badges arrive', () => {
    mocked.getBadges.mockReturnValue(new Promise(() => {}));
    render(<MeBadges username="anu" />);
    expect(screen.getByText('Loading badges…')).toBeInTheDocument();
  });
});
