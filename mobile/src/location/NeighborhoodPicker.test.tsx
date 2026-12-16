import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as endpoints from '../api/endpoints';
import type { Neighborhood } from '../api/endpoints';
import { NeighborhoodPicker } from './NeighborhoodPicker';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const hood = (code: string, name: string, borough: Neighborhood['borough'], residential = true): Neighborhood => ({
  code,
  name,
  borough,
  center: { lat: 40.7, lon: -73.9 },
  residential,
});

const chelsea = hood('MN13', 'Chelsea', 'Manhattan');
const park = hood('BK99', 'Prospect Park', 'Brooklyn', false);
const astoria = hood('QN01', 'Astoria', 'Queens');

beforeEach(() => {
  vi.resetAllMocks();
});

describe('NeighborhoodPicker', () => {
  it('offers residential neighborhoods grouped by borough and picks one', async () => {
    mocked.listNeighborhoods.mockResolvedValue([chelsea, park, astoria]);
    const onPick = vi.fn();
    render(<NeighborhoodPicker onPick={onPick} />);
    const select = await screen.findByLabelText('Choose your neighborhood');
    await userEvent.click(select);
    expect(screen.getByText('Manhattan')).toBeVisible();
    expect(screen.getByText('Queens')).toBeVisible();
    expect(screen.queryByText('Prospect Park')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Chelsea' }));
    expect(onPick).toHaveBeenCalledWith(chelsea);
  });

  it('shows loading, then an error with a retry', async () => {
    mocked.listNeighborhoods.mockRejectedValueOnce(new Error('Network down')).mockResolvedValue([chelsea]);
    render(<NeighborhoodPicker onPick={vi.fn()} label="Where are you?" />);
    expect(screen.getByText('Loading neighborhoods…')).toBeInTheDocument();
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByLabelText('Where are you?')).toBeInTheDocument();
    expect(mocked.listNeighborhoods).toHaveBeenCalledTimes(2);
  });

  it('says so when there is nothing to pick', async () => {
    mocked.listNeighborhoods.mockResolvedValue([park]);
    render(<NeighborhoodPicker onPick={vi.fn()} />);
    expect(await screen.findByText('No neighborhoods to choose from.')).toBeInTheDocument();
  });
});
