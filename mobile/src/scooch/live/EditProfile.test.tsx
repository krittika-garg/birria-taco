import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { EditProfile, readDetails } from './EditProfile';

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
});
afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

async function edit() {
  const onSave = vi.fn();
  render(<EditProfile username="amy" details={readDetails('amy')} onSave={onSave} />);
  await userEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
  await userEvent.type(screen.getByLabelText('Display name'), 'Amy T.');
  return onSave;
}

it('saves a local identity only for the signed-in handle', async () => {
  await edit();
  await userEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(readDetails('amy').name).toBe('Amy T.');
  expect(readDetails('jo').name).toBe('');
});

it('leaves drafts available for retry when storage fails, and drops canceled edits', async () => {
  const save = await edit();
  vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => { throw new Error(); });
  await userEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Couldn’t save');
  expect(screen.getByLabelText('Display name')).toHaveValue('Amy T.');
  await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
  await userEvent.click(screen.getByRole('button', { name: 'Keep editing' }));
  expect(screen.getByLabelText('Display name')).toHaveValue('Amy T.');
  await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
  await userEvent.click(screen.getByRole('button', { name: 'Discard' }));
  await userEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
  expect(screen.getByLabelText('Display name')).toHaveValue('');
  expect(save).not.toHaveBeenCalled();
});

it('protects a newer profile edit in another tab', async () => {
  const save = await edit();
  localStorage.setItem('scooch.profile.amy', JSON.stringify({ name: 'Updated name' }));
  await userEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(screen.getByRole('alert')).toHaveTextContent('another tab');
  expect(readDetails('amy').name).toBe('Updated name');
  expect(save).not.toHaveBeenCalled();
});
