import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { BottomNav } from './BottomNav';

const pill = (path: string) => {
  const { container } = render(<MemoryRouter initialEntries={[path]}><BottomNav /></MemoryRouter>);
  return container.querySelector<HTMLElement>('.tab-on');
};

describe('BottomNav', () => {
  it('keeps the pill on Groups inside a group', () => {
    expect(pill('/groups/g1')?.style.transform).toContain('translateX(300%)');
  });

  it('hides the pill on pages outside the tabs', () => {
    expect(pill('/join/abc')).toBeNull();
  });
});
