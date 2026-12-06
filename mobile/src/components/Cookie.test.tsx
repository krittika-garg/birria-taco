import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Cookie } from './Cookie';

describe('Cookie', () => {
  it('is a button that reports the pick', async () => {
    const onPick = vi.fn();
    render(<Cookie name="Birria Corner" meta="Mexican" onPick={onPick} />);
    await userEvent.click(screen.getByRole('button', { name: 'Birria Corner' }));
    expect(onPick).toHaveBeenCalledOnce();
  });

  it('shows the bite once picked', () => {
    render(<Cookie name="Birria Corner" bitten />);
    expect(screen.getByRole('button', { pressed: true })).toBeInTheDocument();
  });
});
