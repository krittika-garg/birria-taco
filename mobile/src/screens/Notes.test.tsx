import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as api from '../api/endpoints';
import { Notes } from './Notes';

vi.mock('./NotesMap', () => ({ default: () => <div>map stub</div> }));
vi.mock('../location/usePosition', () => ({ usePosition: () => ({ status: 'unavailable', locate: () => {} }), enableHint: () => '' }));

const year = new Date().getFullYear();
const note = (id: string, createdAt: string): api.MyNote => ({
  id, text: `note ${id}`, restaurantId: null, placeName: `Place ${id}`, neighborhood: null,
  createdAt, expiresAt: createdAt, lat: 40.7, lon: -73.9,
});

beforeEach(() => {
  vi.restoreAllMocks();
  HTMLDialogElement.prototype.showModal = vi.fn();
  HTMLDialogElement.prototype.close = vi.fn();
  vi.spyOn(api, 'listRestaurants').mockResolvedValue([]);
});

describe('Notes', () => {
  it('opens on the map and switches to the year of dots', async () => {
    vi.spyOn(api, 'listMyNotes').mockResolvedValue([note('a', `${year}-03-04T15:00:00`), note('b', `${year}-03-04T18:00:00`)]);
    render(<Notes />);
    expect(await screen.findByText('map stub')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('radio', { name: 'Calendar' }));
    const day = await screen.findByRole('button', { name: /March 4: 2 notes/ });
    await userEvent.click(day);
    expect(screen.getByText('note a')).toBeInTheDocument();
    expect(screen.getByText('note b')).toBeInTheDocument();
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
