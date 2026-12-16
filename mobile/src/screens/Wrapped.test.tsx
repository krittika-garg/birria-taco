import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import type { Wrapped as Year } from '../api/endpoints';
import { AppRoutes } from '../App';
import { AuthProvider } from '../auth/AuthContext';
import { Wrapped } from './Wrapped';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const full: Year = {
  year: 2026,
  places: 23,
  topCuisine: 'Mexican',
  topCuisineCount: 14,
  number1: 'La Esquinita',
  beat: 11,
  homeTurf: 'Williamsburg',
  eatenWith: 'matt',
};

const empty: Year = {
  year: 2026,
  places: 0,
  topCuisine: null,
  topCuisineCount: 0,
  number1: null,
  beat: 0,
  homeTurf: null,
  eatenWith: null,
};

beforeEach(() => {
  vi.resetAllMocks();
  setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' });
});

const renderWrapped = () =>
  render(<AuthProvider><MemoryRouter><Wrapped /></MemoryRouter></AuthProvider>);

const noNulls = () => {
  expect(document.body.textContent).not.toMatch(/null|undefined/);
};

describe('Wrapped', () => {
  it('shows a full year', async () => {
    mocked.getWrapped.mockResolvedValue(full);
    renderWrapped();
    expect(await screen.findByText('Palate Wrapped 2026')).toBeInTheDocument();
    expect(screen.getByText('23')).toBeInTheDocument();
    expect(screen.getByText('places. 14 of them were Mexican.')).toBeInTheDocument();
    expect(screen.getByText('La Esquinita')).toBeInTheDocument();
    expect(screen.getByText('Beat 11 other places in head-to-heads.')).toBeInTheDocument();
    expect(screen.getByText('Williamsburg')).toBeInTheDocument();
    expect(screen.getByText('matt')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Close' })).toHaveAttribute('href', '/me');
    noNulls();
  });

  it('asks for this year with the session username', async () => {
    mocked.getWrapped.mockResolvedValue(full);
    renderWrapped();
    await screen.findByText('Palate Wrapped 2026');
    expect(mocked.getWrapped).toHaveBeenCalledWith('anu');
  });

  describe('Share my year', () => {
    afterEach(() => vi.unstubAllGlobals());

    async function tapShare(year = full) {
      mocked.getWrapped.mockResolvedValue(year);
      renderWrapped();
      const button = await screen.findByRole('button', { name: 'Share my year' });
      expect(button).toHaveAttribute('type', 'button');
      fireEvent.click(button);
    }

    it('shares only the year and count, without names or location', async () => {
      const share = vi.fn();
      vi.stubGlobal('navigator', { share });
      await tapShare();
      expect(share).toHaveBeenCalledWith({ text: 'I logged 23 places on Crumb in 2026.' });
    });

    it('does not copy or show a fallback after canceling', async () => {
      const share = vi.fn().mockRejectedValue(new DOMException('Canceled', 'AbortError'));
      const writeText = vi.fn();
      vi.stubGlobal('navigator', { share, clipboard: { writeText } });
      await tapShare();
      expect(share).toHaveBeenCalledOnce();
      expect(writeText).not.toHaveBeenCalled();
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    it('copies when native sharing is unavailable', async () => {
      const writeText = vi.fn();
      vi.stubGlobal('navigator', { clipboard: { writeText } });
      await tapShare({ ...empty, places: 1 });
      expect(await screen.findByRole('status')).toHaveTextContent('Copied');
      expect(writeText).toHaveBeenCalledWith('I logged 1 place on Crumb in 2026.');
    });

    it('offers selectable text if neither API is available', async () => {
      vi.stubGlobal('navigator', {});
      await tapShare(empty);
      expect(await screen.findByRole('status')).toHaveTextContent('I logged 0 places on Crumb in 2026.');
    });
  });

  it('uses the singular for one place of the top cuisine', async () => {
    mocked.getWrapped.mockResolvedValue({ ...full, topCuisineCount: 1 });
    renderWrapped();
    expect(await screen.findByText('places. 1 of them was Mexican.')).toBeInTheDocument();
  });

  it('hides the cuisine line when there is no top cuisine', async () => {
    mocked.getWrapped.mockResolvedValue({ ...full, topCuisine: null, topCuisineCount: 0 });
    renderWrapped();
    expect(await screen.findByText('places.')).toBeInTheDocument();
    expect(screen.queryByText(/of them were/)).not.toBeInTheDocument();
    noNulls();
  });

  it('hides the #1 card when there is no number 1, and shows Beat 0 when there is', async () => {
    mocked.getWrapped.mockResolvedValue({ ...full, number1: null });
    const { unmount } = renderWrapped();
    await screen.findByText('Palate Wrapped 2026');
    expect(screen.queryByText('Your #1')).not.toBeInTheDocument();
    expect(screen.queryByText(/Beat/)).not.toBeInTheDocument();
    noNulls();
    unmount();

    mocked.getWrapped.mockResolvedValue({ ...full, beat: 0 });
    renderWrapped();
    expect(await screen.findByText('Beat 0 other places in head-to-heads.')).toBeInTheDocument();
  });

  it('hides home turf and most eaten with one at a time', async () => {
    mocked.getWrapped.mockResolvedValue({ ...full, homeTurf: null });
    const { unmount } = renderWrapped();
    expect(await screen.findByText('Most eaten with')).toBeInTheDocument();
    expect(screen.queryByText('Home turf')).not.toBeInTheDocument();
    noNulls();
    unmount();

    mocked.getWrapped.mockResolvedValue({ ...full, eatenWith: null });
    renderWrapped();
    expect(await screen.findByText('Home turf')).toBeInTheDocument();
    expect(screen.queryByText('Most eaten with')).not.toBeInTheDocument();
    noNulls();
  });

  it('shows an empty year', async () => {
    mocked.getWrapped.mockResolvedValue(empty);
    renderWrapped();
    expect(await screen.findByText('Palate Wrapped 2026')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('places.')).toBeInTheDocument();
    expect(screen.getByText('Rank a few places and your year fills in here.')).toBeInTheDocument();
    expect(screen.queryByText('Your #1')).not.toBeInTheDocument();
    expect(screen.queryByText('Home turf')).not.toBeInTheDocument();
    expect(screen.queryByText('Most eaten with')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Close' })).toBeInTheDocument();
    noNulls();
  });

  it('shows loading, then an error, with Close in both', async () => {
    mocked.getWrapped.mockRejectedValue(new Error('Network down'));
    renderWrapped();
    expect(screen.getByText('Loading…')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Close' })).toBeInTheDocument();
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    expect(screen.getByRole('link', { name: 'Close' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Share my year' })).not.toBeInTheDocument();
  });
});

describe('Wrapped route', () => {
  it('sends a logged-out visitor to login', () => {
    setSession(null);
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/wrapped']}>
          <AppRoutes />
        </MemoryRouter>
      </AuthProvider>,
    );
    expect(screen.getByRole('button', { name: 'Log in' })).toBeInTheDocument();
    expect(mocked.getWrapped).not.toHaveBeenCalled();
  });
});

it.each([full, empty])('groups the live year total with its unit and returns to settings', async year => {
  mocked.getWrapped.mockResolvedValue(year);
  mocked.listRestaurants.mockResolvedValue([]);
  render(<AuthProvider><MemoryRouter initialEntries={[{ pathname: '/wrapped', state: { from: '/settings' } }]}>
    <Wrapped live />
  </MemoryRouter></AuthProvider>);
  expect(await screen.findByRole('heading', { name: year.places + ' places' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Close' })).toHaveAttribute('href', '/settings');
  expect(screen.queryByText(/Palate Wrapped|Share my year/)).toBeNull();
  if (year.number1) expect(screen.getByText(year.number1)).toBeVisible();
  else expect(screen.getByText('Find a place')).toHaveAttribute('href', '/search');
});
