import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Cookie } from './Cookie';

const place = { name: 'Birria Corner', cuisine: 'Mexican', city: 'New York' };

describe('Cookie', () => {
  it('is a button that reports the pick', async () => {
    const onPick = vi.fn();
    render(<Cookie place={place} onPick={onPick} />);
    await userEvent.click(screen.getByRole('button', { name: 'Birria Corner' }));
    expect(onPick).toHaveBeenCalledOnce();
  });

  it('shows the bite once picked', () => {
    const { container } = render(<Cookie place={place} bitten />);
    expect(screen.getByRole('button', { pressed: true })).toBeInTheDocument();
    expect(container.querySelector('.bite')).toBeInTheDocument();
  });
});
