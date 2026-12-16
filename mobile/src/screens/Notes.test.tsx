import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as api from '../api/endpoints';
import { Notes } from './Notes';

// Either map engine may load, depending on whether a Google key is set.
vi.mock('./NotesMap', () => ({ default: ({ notes }: { notes: api.MyNote[] }) => <div>map with {notes.length}</div> }));
vi.mock('./NotesGoogleMap', () => ({ default: ({ notes }: { notes: api.MyNote[] }) => <div>map with {notes.length}</div> }));
vi.mock('../location/usePosition', () => ({ usePosition: () => ({ status: 'unavailable', locate: () => {} }), enableHint: () => '' }));

const DAY = 86_400_000;
const at = (daysAgo: number) => new Date(new Date().setHours(12, 0, 0, 0) - daysAgo * DAY);
const note = (id: string, daysAgo: number, extra: Partial<api.MyNote> = {}): api.MyNote => ({
  id, text: `note ${id}`, restaurantId: null, placeName: `Place ${id}`, neighborhood: null,
  // Expiry counts from now, not noon, so "in N days" doesn't depend on when the test runs.
  createdAt: at(daysAgo).toISOString(), expiresAt: new Date(Date.now() + (90 - daysAgo) * DAY - 60_000).toISOString(),
  photoUrl: null, lat: 40.7, lon: -73.9, ...extra,
});
const dayName = (daysAgo: number) =>
  at(daysAgo).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });

beforeEach(() => {
  vi.restoreAllMocks();
  HTMLDialogElement.prototype.showModal = vi.fn();
  HTMLDialogElement.prototype.close = vi.fn();
  vi.spyOn(api, 'listRestaurants').mockResolvedValue([]);
});

describe('Notes', () => {
  it('maps only active notes', async () => {
    vi.spyOn(api, 'listMyNotes').mockResolvedValue([note('a', 3), note('old', 400)]);
    render(<Notes />);
    expect(await screen.findByText('1 active note')).toBeInTheDocument();
    expect(screen.getByText('map with 1')).toBeInTheDocument();
  });

  it('shows active notes from the last 90 days, with when they move to the archive', async () => {
    vi.spyOn(api, 'listMyNotes').mockResolvedValue([note('a', 3), note('b', 3, { photoUrl: 'https://x/p.jpg' }), note('old', 400)]);
    render(<Notes />);
    await screen.findByText('2 active notes');
    await userEvent.click(screen.getByRole('radio', { name: 'Calendar' }));

    expect(screen.queryByRole('button', { name: new RegExp(dayName(400)) })).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: `${dayName(3)}: 2 notes` }));
    expect(screen.getByText('note a')).toBeInTheDocument();
    expect(screen.getAllByText('Moves to archive in 87 days')).toHaveLength(2);
    expect(document.querySelector('.notes-day-photo')).toHaveAttribute('src', 'https://x/p.jpg');
  });

  it('archives every year, newest first', async () => {
    vi.spyOn(api, 'listMyNotes').mockResolvedValue([note('a', 3), note('old', 400)]);
    render(<Notes />);
    await screen.findByText('1 active note');
    await userEvent.click(screen.getByRole('radio', { name: 'Calendar' }));
    await userEvent.click(screen.getByRole('radio', { name: 'Archive' }));

    const years = screen.getAllByRole('region').map((r) => r.getAttribute('aria-label'));
    expect(years[0]).toBe(String(new Date().getFullYear()));
    expect(years).toContain(String(at(400).getFullYear()));
    await userEvent.click(screen.getByRole('button', { name: `${dayName(400)}: 1 note` }));
    expect(screen.getByText('note old')).toBeInTheDocument();
    expect(screen.getByText('Archived')).toBeInTheDocument();
  });

  it('says so when the notes cannot load', async () => {
    vi.spyOn(api, 'listMyNotes').mockRejectedValue(new Error('405'));
    render(<Notes />);
    expect(await screen.findByText('Couldn’t load your notes.')).toBeInTheDocument();
  });

  it('opens the new note sheet from +', async () => {
    vi.spyOn(api, 'listMyNotes').mockResolvedValue([]);
    render(<Notes />);
    await userEvent.click(screen.getByRole('button', { name: 'New note' }));
    expect(await screen.findByText(/Save a place with a location/)).toBeInTheDocument();
  });
});
