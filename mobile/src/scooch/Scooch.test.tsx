import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import Scooch from './Scooch';

// Scooch lazy-loads these large modules. Load them up front, so a slow first
// import on a busy machine doesn't use up waitFor's 1 s.
const views = import.meta.glob('./views/*.tsx');
beforeAll(async () => {
  await Promise.all(Object.values(views).map((load) => load()));
}, 30_000);

function open(name: string) {
  render(<MemoryRouter initialEntries={['/scooch/' + name]}><Scooch /></MemoryRouter>);
  return visible(name);
}
async function visible(name: string) {
  await waitFor(() => expect(document.querySelector('[data-screen]')).toHaveAttribute('data-screen', name));
}
async function go(name: string) {
  const link = document.querySelector('[data-go="' + name + '"]');
  if (!link) throw Error('Missing link to ' + name);
  fireEvent.click(link);
  await visible(name);
}

describe('Scooch journeys', () => {
  it('switches tabs, narrows a cuisine and removes its filter', async () => {
    // Keep cold module transformation out of the UI wait.
    await import('./views/social');
    await open('Main');
    await go('Lists');
    await go('ListsSearch');
    await go('ListsMexican');
    expect(screen.getByLabelText('Ranked 9')).toBeInTheDocument();
    await go('Lists');
    await go('Profile');
    await go('Search');
    await go('Meals');
  });
  it('compares a visit and returns to Lists', async () => {
    await open('Lists');
    for (const name of ['LogVisit', 'LogHow', 'LogCompare', 'RankLanded', 'Lists']) await go(name);
  });
  it('keeps a pick after switching to Want to try', async () => {
    await open('ForYou');
    fireEvent.click(screen.getAllByLabelText('Save to Want to try')[0]);
    await screen.findByText('Saved to Want to try');
    await go('ListsWant');
    expect(await screen.findByText('Hamburger America')).toBeVisible();
  });
  it('accepts an invitation and opens the unlocked ballot', async () => {
    await open('MealInvite');
    await go('RSVPGoing');
    expect(screen.getByText(/Seat saved/)).toBeVisible();
    await go('RSVPVoteUnlocked');
  });
  it('keeps guest participation link-only', async () => {
    await open('WebRSVP');
    fireEvent.click(screen.getByRole('checkbox'));
    for (const name of ['WebAllergies', 'WebPrefs', 'WebVote', 'WebVoted']) await go(name);
    expect(document.body.textContent).not.toMatch(/text you|phone number/i);
  });
});

describe('Scooch decisions', () => {
  it('reflects the comparison winner in both the landing and list screens', async () => {
    await open('LogHow');
    await go('LogCompare');
    await go('RankLanded');
    expect(screen.getByLabelText('Ranked 1 of 42')).toBeVisible();
    await go('Lists');
    expect(screen.getByLabelText('Ranked 1').closest('a')).toHaveTextContent('Birria-Landia');
  });
  it('prevents two vetoes and allows an undo', async () => {
    await open('MealVote');
    const [first, second] = screen.getAllByLabelText(/^Veto /);
    fireEvent.click(first);
    await waitFor(() => expect(first).toHaveAttribute('aria-pressed', 'true'));
    fireEvent.click(second);
    await screen.findByText(/Undo your previous veto/);
    fireEvent.click(first);
    await waitFor(() => expect(first).toHaveAttribute('aria-pressed', 'false'));
    fireEvent.click(second);
    await waitFor(() => expect(second).toHaveAttribute('aria-pressed', 'true'));
  });
  it('routes a host through the crew, time, ballot and invite preview', async () => {
    await open('Meals');
    for (const name of ['Plan', 'WhoCrew', 'When', 'WhereVote', 'Preview', 'Sent']) await go(name);
  });
  it('does not advance guest RSVP without age confirmation', async () => {
    await open('WebRSVP');
    fireEvent.click(screen.getByText('Going'));
    expect(await screen.findByText(/Confirm you’re 18/)).toBeVisible();
    await visible('WebRSVP');
  });
  it('renders matching places, no results and recent queries', async () => {
    await open('ListsSearch');
    fireEvent.click(screen.getByText('ramen'));
    expect(await screen.findByText('Ippudo')).toBeVisible();
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzzzz' } });
    expect(await screen.findByText('No matches')).toBeVisible();
  });
});

describe('Scooch fallback screens', () => {
  it('opens the review index and filters by ID', async () => {
    await open('Previews');
    fireEvent.click(screen.getByText('All screens'));
    fireEvent.change(await screen.findByRole('searchbox'), { target: { value: 'RSVPGoing' } });
    expect(screen.getByText('RSVPGoing')).toHaveAttribute('href', '/scooch/RSVPGoing');
  });
  it('uses a non-phone onboarding route', async () => {
    await open('Welcome');
    expect(screen.getByRole('link', { name: 'Sign in with username' })).toHaveAttribute('href', '/login');
    await go('Name');
    await go('OnbAllergies');
    await go('FeedEmpty');
  });
  it('navigates from the feed to settings and back through a direct link', async () => {
    await open('Main');
    await go('Profile');
    await go('Settings');
    await go('Privacy');
    fireEvent.keyDown(document.querySelector('main')!, { key: 'Escape' });
    await visible('Settings');
  });
});
