import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '../api/client';
import * as endpoints from '../api/endpoints';
import type { FoundNote, OwnNote, Restaurant } from '../api/endpoints';
import * as position from '../location/usePosition';
import { enableHint, type Position } from '../location/usePosition';
import { LeaveNote, Nearby } from './Nearby';

vi.mock('../api/endpoints');
// jsdom has no canvas: pretend every photo crops to the same tiny JPEG.
vi.mock('./notePhoto', () => ({ squarePhoto: () => Promise.resolve('data:image/jpeg;base64,SQ') }));
vi.mock('../location/usePosition', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../location/usePosition')>()),
  usePosition: vi.fn(),
}));
const mocked = vi.mocked(endpoints);
const usePosition = vi.mocked(position.usePosition);

const NOW = new Date('2026-12-13T12:00:00Z');
const daysAgo = (n: number) => new Date(NOW.getTime() - n * 86_400_000 - 3_600_000).toISOString();

const here = { lat: 40.7, lon: -73.9 };
const locate = vi.fn();
const pick = vi.fn();
const ready: Position = { status: 'ready', where: here, label: null, source: 'gps', problem: null, slow: false, locate, pick };
const denied: Position = { status: 'unavailable', where: null, label: null, source: null, problem: 'denied', slow: false, locate, pick };

const place = (id: string, name: string, withLocation = true): Restaurant => ({
  _id: id,
  name,
  city: 'New York',
  cuisine: 'Mexican',
  notes: '',
  rating: null,
  location: withLocation ? { type: 'Point', coordinates: [-73.95, 40.71] } : null,
});

const note = (i: number, over: Partial<FoundNote> = {}): FoundNote => ({
  id: `n${i}`,
  author: `friend${i}`,
  text: `Note number ${i}`,
  placeName: `Spot ${i}`,
  neighborhood: null,
  distanceM: 50,
  createdAt: daysAgo(0),
  ...over,
});

const own = (placeName: string): OwnNote => ({
  id: 'mine',
  text: 'x',
  restaurantId: null,
  placeName,
  neighborhood: null,
  createdAt: NOW.toISOString(),
  expiresAt: NOW.toISOString(),
  photoUrl: null,
});

beforeEach(() => {
  vi.resetAllMocks();
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.setSystemTime(NOW);
  usePosition.mockReturnValue(ready);
  mocked.nearbyNotes.mockResolvedValue([]);
  mocked.listRestaurants.mockResolvedValue([place('r1', 'Taqueria Uno'), place('r2', 'No Pin', false)]);
});

afterEach(() => {
  vi.useRealTimers();
});

const setup = () => userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

describe('Nearby notes', () => {
  it('asks for GPS without the neighborhood fallback', async () => {
    render(<Nearby />);
    expect(usePosition).toHaveBeenCalledWith({ allowPicker: false });
    await screen.findByText('No notes here. Leave the first one.');
  });

  it('shows up to 5 notes with place, text, age, distance and author', async () => {
    mocked.nearbyNotes.mockResolvedValue([
      note(1, { neighborhood: { name: 'Chelsea', code: 'MN13' }, distanceM: 100 }),
      ...[2, 3, 4, 5, 6].map((i) => note(i)),
    ]);
    render(<Nearby />);

    const list = await screen.findByRole('list', { name: 'Notes near you' });
    const cards = within(list).getAllByRole('listitem');
    expect(cards).toHaveLength(5);
    expect(mocked.nearbyNotes).toHaveBeenCalledWith(here);
    const first = cards[0];
    expect(first).toHaveTextContent('Spot 1');
    expect(first).toHaveTextContent('Chelsea');
    expect(first).toHaveTextContent('Note number 1');
    expect(first).toHaveTextContent('@friend1');
    expect(first).toHaveTextContent('left today');
    expect(first).toHaveTextContent('about 100 m away');
  });

  it('says how many days ago each note was left', async () => {
    mocked.nearbyNotes.mockResolvedValue([
      note(1, { createdAt: daysAgo(0) }),
      note(2, { createdAt: daysAgo(1) }),
      note(3, { createdAt: daysAgo(4) }),
    ]);
    render(<Nearby />);
    expect(await screen.findByText(/left today/)).toBeInTheDocument();
    expect(screen.getByText(/left 1 day ago/)).toBeInTheDocument();
    expect(screen.getByText(/left 4 days ago/)).toBeInTheDocument();
  });

  it('shows the empty state', async () => {
    render(<Nearby />);
    expect(await screen.findByText('No notes here. Leave the first one.')).toBeInTheDocument();
    expect(screen.queryByRole('list', { name: 'Notes near you' })).not.toBeInTheDocument();
  });

  it('shows loading while locating and fetching', async () => {
    usePosition.mockReturnValue({ ...ready, status: 'locating', where: null });
    const { rerender } = render(<Nearby />);
    expect(screen.getByText('Finding you…')).toBeInTheDocument();
    expect(mocked.nearbyNotes).not.toHaveBeenCalled();

    usePosition.mockReturnValue({ ...ready, status: 'locating', where: null, slow: true });
    rerender(<Nearby />);
    expect(screen.getByText('Still finding you…')).toBeInTheDocument();

    mocked.nearbyNotes.mockReturnValue(new Promise(() => {}));
    usePosition.mockReturnValue(ready);
    rerender(<Nearby />);
    expect(screen.getByText('Loading notes…')).toBeInTheDocument();
  });

  it('shows an error and retries', async () => {
    mocked.nearbyNotes.mockRejectedValueOnce(new ApiError(500, 'Server error'));
    const user = setup();
    render(<Nearby />);

    expect(await screen.findByText('Server error')).toBeInTheDocument();
    mocked.nearbyNotes.mockResolvedValue([note(1)]);
    await user.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('Note number 1')).toBeInTheDocument();
    expect(screen.queryByText('Server error')).not.toBeInTheDocument();
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(2);
  });

  it('counts down a 429, with Refresh and auto-refresh paused meanwhile', async () => {
    mocked.nearbyNotes.mockRejectedValueOnce(new ApiError(429, 'Too many requests', 30));
    render(<Nearby />);

    expect(await screen.findByText('Slow down, try again in 30s')).toBeInTheDocument();
    const refresh = screen.getByRole('button', { name: 'Refresh' });
    expect(refresh).toBeDisabled();

    await advance(1000);
    expect(screen.getByText('Slow down, try again in 29s')).toBeInTheDocument();
    expect(refresh).toBeDisabled();

    await advance(29_000);
    expect(screen.queryByText(/Slow down/)).not.toBeInTheDocument();
    expect(refresh).toBeEnabled();
    // No immediate refetch when the wait ends: back on the 60 s schedule.
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(1);

    await advance(59_000);
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(1);
    await advance(1000);
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(2);
  });

  it('falls back to 60 s when a 429 has no Retry-After', async () => {
    mocked.nearbyNotes.mockRejectedValueOnce(new ApiError(429, 'Too many requests', null));
    render(<Nearby />);
    expect(await screen.findByText('Slow down, try again in 60s')).toBeInTheDocument();
  });

  it('auto-refreshes every 60 s and not before', async () => {
    render(<Nearby />);
    await screen.findByText('No notes here. Leave the first one.');
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(1);

    await advance(59_000);
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(1);
    await advance(1000);
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(2);
    await advance(59_000);
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(2);
    await advance(1000);
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(3);
  });

  it('restarts the 60 s timer after a manual refresh', async () => {
    render(<Nearby />);
    await screen.findByText('No notes here. Leave the first one.');

    await advance(30_000);
    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }));
    // Let the refresh settle inside act, so the timer restarts now. user.click can
    // return before that, and act would then hold the restart until after the 59 s.
    await advance(0);
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeEnabled();
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(2);

    await advance(59_000);
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(2);
    await advance(1000);
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(3);
  });
});

describe('Nearby without GPS', () => {
  beforeEach(() => {
    usePosition.mockReturnValue(denied);
  });

  it('explains how to enable location and never asks for notes', async () => {
    const user = setup();
    render(<Nearby />);

    expect(screen.getByRole('heading', { name: 'Nearby needs your location' })).toBeInTheDocument();
    expect(screen.getByText(enableHint('denied'))).toBeInTheDocument();
    expect(screen.queryByText(/neighborhood/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('combobox', { name: /neighborhood/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(locate).toHaveBeenCalled();

    const where = await screen.findByRole('combobox', { name: 'Where' });
    expect(within(where).queryByRole('option', { name: /Here/ })).not.toBeInTheDocument();
    expect(mocked.nearbyNotes).not.toHaveBeenCalled();
  });

  it('still leaves a note at a saved place', async () => {
    mocked.createNote.mockResolvedValue(own('Taqueria Uno'));
    const user = setup();
    render(<Nearby />);

    await screen.findByRole('combobox', { name: 'Where' });
    await user.type(screen.getByRole('textbox', { name: 'Your note' }), 'Try the consome');
    await user.click(screen.getByRole('button', { name: 'Leave note' }));

    expect(mocked.createNote).toHaveBeenCalledWith({ text: 'Try the consome', restaurantId: 'r1' });
    expect(mocked.nearbyNotes).not.toHaveBeenCalled();
  });

  it('says what to do when there is nowhere to leave a note', async () => {
    mocked.listRestaurants.mockResolvedValue([place('r2', 'No Pin', false)]);
    render(<Nearby />);
    expect(
      await screen.findByText('Save a place with a location, or turn on location, to leave a note.'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Leave note' })).not.toBeInTheDocument();
  });
});

describe('Leave a note', () => {
  it('lists only saved places with a location, plus here', async () => {
    render(<Nearby />);
    const where = await screen.findByRole('combobox', { name: 'Where' });
    const options = within(where).getAllByRole('option').map((o) => o.textContent);
    expect(options).toEqual(['Taqueria Uno', 'Here (your current location)']);
    expect(where).toHaveValue('r1');
  });

  it('counts characters and only allows 1 to 280 non-blank', async () => {
    const user = setup();
    render(<Nearby />);
    await screen.findByRole('combobox', { name: 'Where' });
    const box = screen.getByRole('textbox', { name: 'Your note' });
    const submit = screen.getByRole('button', { name: 'Leave note' });

    expect(screen.getByText('0 / 280')).toBeInTheDocument();
    expect(submit).toBeDisabled();

    await user.type(box, '   ');
    expect(screen.getByText('3 / 280')).toBeInTheDocument();
    expect(submit).toBeDisabled();

    await user.clear(box);
    await user.click(box);
    await user.paste('a'.repeat(280));
    expect(screen.getByText('280 / 280')).toBeInTheDocument();
    expect(submit).toBeEnabled();

    await user.type(box, 'b');
    expect(screen.getByText('281 / 280')).toBeInTheDocument();
    expect(submit).toBeDisabled();
  });

  it('attaches a square photo to the note', async () => {
    mocked.createNote.mockResolvedValue(own('Taqueria Uno'));
    const user = setup();
    render(<LeaveNote here={null} withPhoto />);
    await screen.findByRole('combobox', { name: 'Where' });

    await user.upload(screen.getByLabelText('Add a photo'), new File(['x'], 'p.jpg', { type: 'image/jpeg' }));
    expect(await screen.findByRole('img', { name: 'Your photo' })).toHaveAttribute('src', 'data:image/jpeg;base64,SQ');
    await user.type(screen.getByRole('textbox', { name: 'Your note' }), 'Look');
    await user.click(screen.getByRole('button', { name: 'Leave note' }));
    expect(mocked.createNote).toHaveBeenCalledWith({ text: 'Look', restaurantId: 'r1', photo: 'data:image/jpeg;base64,SQ' });
  });

  it('has no photo picker on Nearby', async () => {
    setup();
    render(<Nearby />);
    await screen.findByRole('combobox', { name: 'Where' });
    expect(screen.queryByLabelText('Add a photo')).toBeNull();
  });

  it('leaves a note at a saved place and confirms', async () => {
    mocked.createNote.mockResolvedValue(own('Taqueria Uno'));
    const user = setup();
    render(<Nearby />);
    await screen.findByRole('combobox', { name: 'Where' });

    await user.type(screen.getByRole('textbox', { name: 'Your note' }), 'Ask for the salsa');
    await user.click(screen.getByRole('button', { name: 'Leave note' }));

    expect(mocked.createNote).toHaveBeenCalledWith({ text: 'Ask for the salsa', restaurantId: 'r1' });
    expect(
      await screen.findByText('Note left at Taqueria Uno. Friends who follow you will see it nearby.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Your note' })).toHaveValue('');
    await user.click(screen.getByRole('button', { name: 'Undo note' }));
    expect(mocked.deleteNote).toHaveBeenCalledWith('mine');
    expect(await screen.findByText('Note removed.')).toBeInTheDocument();
    // Your own notes never show up nearby, so the list isn't refetched.
    expect(mocked.nearbyNotes).toHaveBeenCalledTimes(1);
  });

  it('leaves a note here with a place name', async () => {
    mocked.createNote.mockResolvedValue(own('Corner bench'));
    const user = setup();
    render(<Nearby />);
    const where = await screen.findByRole('combobox', { name: 'Where' });

    await user.selectOptions(where, 'here');
    await user.type(screen.getByRole('textbox', { name: 'Your note' }), 'Great view');
    const submit = screen.getByRole('button', { name: 'Leave note' });
    expect(submit).toBeDisabled();

    await user.type(screen.getByRole('textbox', { name: 'Place name' }), 'Corner bench');
    await user.click(submit);

    expect(mocked.createNote).toHaveBeenCalledWith({
      text: 'Great view',
      lat: here.lat,
      lon: here.lon,
      placeName: 'Corner bench',
    });
    expect(await screen.findByText(/Note left at Corner bench\./)).toBeInTheDocument();
  });

  it('shows a create error inline', async () => {
    mocked.createNote.mockRejectedValue(new ApiError(400, 'Note text is too long'));
    const user = setup();
    render(<Nearby />);
    await screen.findByRole('combobox', { name: 'Where' });

    await user.type(screen.getByRole('textbox', { name: 'Your note' }), 'Hello');
    await user.click(screen.getByRole('button', { name: 'Leave note' }));

    expect(await screen.findByText('Note text is too long')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Your note' })).toHaveValue('Hello');
  });

  it('shows a create 429 inline', async () => {
    mocked.createNote.mockRejectedValue(new ApiError(429, 'Too many requests', 12));
    const user = setup();
    render(<Nearby />);
    await screen.findByRole('combobox', { name: 'Where' });

    await user.type(screen.getByRole('textbox', { name: 'Your note' }), 'Hello');
    await user.click(screen.getByRole('button', { name: 'Leave note' }));

    expect(await screen.findByText('Slow down, try again in 12s')).toBeInTheDocument();
  });

  it('keeps the notes list when saved places fail to load', async () => {
    mocked.listRestaurants.mockRejectedValue(new ApiError(500, 'Places broke'));
    mocked.nearbyNotes.mockResolvedValue([note(1)]);
    render(<Nearby />);

    expect(await screen.findByText('Places broke')).toBeInTheDocument();
    expect(await screen.findByText('Note number 1')).toBeInTheDocument();
    // "Here" still works without saved places.
    const where = screen.getByRole('combobox', { name: 'Where' });
    expect(within(where).getAllByRole('option').map((o) => o.textContent)).toEqual(['Here (your current location)']);
  });
});
