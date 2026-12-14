import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as endpoints from '../api/endpoints';
import type { TasteProfile } from '../api/endpoints';
import { TasteDiet } from './TasteDiet';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

// A brand-new user's profile: nothing ranked, no quiz, no overrides.
const empty: TasteProfile = {
  cuisines: [],
  mean: null,
  ranked: 0,
  quiz: null,
  overrides: {},
  restrictions: { diet: [], allergies: [] },
};

beforeEach(() => {
  vi.resetAllMocks();
});

const renderTaste = () => render(<MemoryRouter><TasteDiet /></MemoryRouter>);

describe('TasteDiet', () => {
  it('shows loading, then a link to the quiz when it hasn’t been taken', async () => {
    mocked.getTasteProfile.mockResolvedValue(empty);
    renderTaste();
    expect(screen.getByText('Loading your taste profile…')).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: 'Take the taste quiz' })).toHaveAttribute('href', '/onboarding');
    expect(screen.getByRole('button', { name: 'Save cuisines' })).toBeDisabled();
  });

  it('shows the type and a retake link once the quiz is taken', async () => {
    mocked.getTasteProfile.mockResolvedValue({
      ...empty,
      quiz: { type: 'BSAN', words: ['bold', 'social'], takenAt: '2026-12-01T00:00:00Z' },
    });
    renderTaste();
    expect(await screen.findByText('BSAN')).toBeInTheDocument();
    expect(screen.getByText('bold · social')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Retake the quiz' })).toHaveAttribute('href', '/onboarding');
  });

  it('shows the error and retries', async () => {
    mocked.getTasteProfile.mockRejectedValueOnce(new Error('Network down')).mockResolvedValue(empty);
    renderTaste();
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(await screen.findByRole('link', { name: 'Take the taste quiz' })).toBeInTheDocument();
    expect(mocked.getTasteProfile).toHaveBeenCalledTimes(2);
  });
});
