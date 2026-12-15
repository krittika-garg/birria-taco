import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as endpoints from '../api/endpoints';
import type { TasteProfile } from '../api/endpoints';
import { TasteDraft, TasteEditor } from './TasteEditor';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const profile = (over: Partial<TasteProfile> = {}): TasteProfile => ({
  cuisines: [],
  mean: null,
  ranked: 0,
  quiz: null,
  overrides: {},
  restrictions: { diet: [], allergies: [] },
  ...over,
});

beforeEach(() => {
  vi.resetAllMocks();
});

describe('TasteEditor', () => {
  it('lists every cuisine, overrides first', () => {
    render(<TasteEditor profile={profile({ overrides: { Thai: 'love' } })} />);
    const selects = screen.getAllByRole('combobox');
    expect(selects).toHaveLength(26);
    expect(selects[0]).toHaveAccessibleName('Thai');
    expect(selects[0]).toHaveValue('love');
    expect(screen.getByRole('combobox', { name: 'Italian' })).toHaveValue('');
  });

  it('keeps Save disabled until something changes', async () => {
    render(<TasteEditor profile={profile({ overrides: { Thai: 'love' } })} />);
    const save = screen.getByRole('button', { name: 'Save cuisines' });
    expect(save).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Save diet and allergies' })).toBeDisabled();
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Thai' }), 'like');
    expect(save).toBeEnabled();
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Thai' }), 'love');
    expect(save).toBeDisabled();
  });

  it('saves the whole map minus "No preference" rows', async () => {
    const saved = profile({ overrides: { Thai: 'love', Pizza: 'avoid' } });
    mocked.setTasteOverrides.mockResolvedValue(saved);
    render(<TasteEditor profile={profile({ overrides: { Thai: 'love', Greek: 'meh' } })} />);
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Greek' }), '');
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Pizza' }), 'avoid');
    await userEvent.click(screen.getByRole('button', { name: 'Save cuisines' }));
    expect(mocked.setTasteOverrides).toHaveBeenCalledWith({ Pizza: 'avoid', Thai: 'love' });
    expect(await screen.findByRole('status')).toHaveTextContent('Saved');
    expect(screen.getByRole('button', { name: 'Save cuisines' })).toBeDisabled();
  });

  it('sends {} when every override is cleared', async () => {
    mocked.setTasteOverrides.mockResolvedValue(profile());
    render(<TasteEditor profile={profile({ overrides: { Thai: 'love' } })} />);
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Thai' }), '');
    await userEvent.click(screen.getByRole('button', { name: 'Save cuisines' }));
    expect(mocked.setTasteOverrides).toHaveBeenCalledWith({});
  });

  it('toggles diet and allergy chips and saves them', async () => {
    mocked.setTasteRestrictions.mockResolvedValue(
      profile({ restrictions: { diet: ['vegan'], allergies: ['tree_nut'] } }),
    );
    render(<TasteEditor profile={profile({ restrictions: { diet: ['halal'], allergies: [] } })} />);
    const halal = screen.getByRole('button', { name: 'halal' });
    expect(halal).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(halal);
    expect(halal).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(screen.getByRole('button', { name: 'vegan' }));
    await userEvent.click(screen.getByRole('button', { name: 'tree nut' }));
    await userEvent.click(screen.getByRole('button', { name: 'Save diet and allergies' }));
    expect(mocked.setTasteRestrictions).toHaveBeenCalledWith({ diet: ['vegan'], allergies: ['tree_nut'] });
    expect(await screen.findByRole('status')).toHaveTextContent('Saved');
    expect(screen.getByRole('button', { name: 'tree nut' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('keeps the draft when saving fails', async () => {
    mocked.setTasteOverrides.mockRejectedValue(new Error('Server error'));
    render(<TasteEditor profile={profile()} />);
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Korean' }), 'love');
    await userEvent.click(screen.getByRole('button', { name: 'Save cuisines' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Server error');
    expect(screen.getByRole('combobox', { name: 'Korean' })).toHaveValue('love');
    expect(screen.getByRole('button', { name: 'Save cuisines' })).toBeEnabled();
  });
});

it('keeps unsaved choices within one account and discards each section independently', async () => {
  const route = (owner: string, show = true) => <TasteDraft key={owner}>{show && <TasteEditor profile={profile()} />}</TasteDraft>;
  const { rerender } = render(route('host'));
  const dairy = () => screen.getByRole('button', { name: 'dairy' });
  const mexican = () => screen.getByRole('combobox', { name: 'Mexican' });
  await userEvent.click(dairy());
  await userEvent.selectOptions(mexican(), 'like');
  rerender(route('host', false));
  rerender(route('host'));
  expect(dairy()).toHaveAttribute('aria-pressed', 'true');
  expect(mexican()).toHaveValue('like');
  await userEvent.click(screen.getByLabelText('Discard cuisines'));
  expect(mexican()).toHaveValue('');
  expect(dairy()).toHaveAttribute('aria-pressed', 'true');
  mocked.setTasteRestrictions.mockRejectedValueOnce(new Error('Offline'));
  await userEvent.click(screen.getByLabelText('Save diet and allergies'));
  expect(await screen.findByRole('alert')).toHaveTextContent('Offline');
  expect(dairy()).toHaveAttribute('aria-pressed', 'true');
  await userEvent.click(screen.getByLabelText('Discard diet and allergies'));
  expect(screen.queryByRole('alert')).toBeNull();
  expect(dairy()).toHaveAttribute('aria-pressed', 'false');
  await userEvent.click(dairy());
  rerender(route('guest'));
  expect(dairy()).toHaveAttribute('aria-pressed', 'false');
  expect(mocked.setTasteRestrictions).toHaveBeenCalledTimes(1);
  expect(mocked.setTasteOverrides).not.toHaveBeenCalled();
});
