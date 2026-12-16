import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { setSession } from '../api/client';
import { AuthProvider } from '../auth/AuthContext';
import { DinnerTools } from './GroupDinner';
import { invitePreview, type Plan } from './GroupPlan';

it('keeps requests on the host device and strips them from invitation links', async () => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
  setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' });
  const plan: Plan = { id: 'g', title: 'Friday', when: '2099-03-01T15:00:00.000Z',
    pin: { name: 'Semma' }, cover: 0, fixed: true, hosting: true, guests: [] };
  const save = vi.fn(() => false);
  const user = userEvent.setup();
  render(<AuthProvider><MemoryRouter><DinnerTools plan={plan} name="Semma" save={save} /></MemoryRouter></AuthProvider>);
  await user.click(screen.getByText('Get a table'));
  await user.click(screen.getByText('I booked it'));
  await user.click(screen.getByText('Birthday'));
  await user.type(screen.getByLabelText('Special requests'), 'Quiet corner');
  await user.click(screen.getByText('Save booking note'));
  const next = { ...plan, table: 1, reservation: { occasion: 'Birthday', request: 'Quiet corner' } };
  expect(save).toHaveBeenCalledWith(next);
  expect(invitePreview(next)).toEqual(invitePreview(plan));
  expect(screen.getByRole('alert')).toBeVisible();
  expect(screen.getByLabelText('Special requests')).toHaveValue('Quiet corner');
});
