import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StrictMode } from 'react';
import { MemoryRouter, Route, Routes, useParams } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError, setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { AppRoutes } from '../App';
import { AuthProvider } from '../auth/AuthContext';
import { JoinGroup } from './JoinGroup';
import { invitePreview, plans, remember, type Plan } from './GroupPlan';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const group: endpoints.Group = {
  id: 'g1',
  host: 'dan',
  members: ['dan', 'anu'],
  inviteToken: 't',
  expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
};

function GroupStub() {
  return <p data-testid="group">group {useParams().id}</p>;
}

const renderJoin = (strict = false) => {
  const tree = (
    <AuthProvider>
      <MemoryRouter initialEntries={['/join/t']}>
        <Routes>
          <Route path="/join/:token" element={<JoinGroup />} />
          <Route path="/groups/:id" element={<GroupStub />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
  return render(strict ? <StrictMode>{tree}</StrictMode> : tree);
};

beforeEach(() => {
  vi.resetAllMocks();
  setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' });
});

describe('JoinGroup', () => {
  it('joins and opens the group', async () => {
    mocked.joinGroup.mockResolvedValue(group);
    renderJoin();
    expect(mocked.joinGroup).not.toHaveBeenCalled();
    await userEvent.click(screen.getByText('Join meal'));
    expect(await screen.findByTestId('group')).toHaveTextContent('group g1');
    expect(mocked.joinGroup).toHaveBeenCalledWith('t');
  });

  it('joins once under StrictMode', async () => {
    mocked.joinGroup.mockResolvedValue(group);
    renderJoin(true);
    await userEvent.click(screen.getByText('Join meal'));
    expect(await screen.findByTestId('group')).toHaveTextContent('group g1');
    expect(mocked.joinGroup).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('says an expired invite has expired', async () => {
    mocked.joinGroup.mockRejectedValue(new ApiError(404, 'Group not found'));
    renderJoin();
    await userEvent.click(screen.getByText('Join meal'));
    expect(await screen.findByText('This invite has expired')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See your groups' })).toHaveAttribute('href', '/groups');
  });

  it('shows other errors with a retry', async () => {
    mocked.joinGroup.mockRejectedValueOnce(new Error('Network down')).mockResolvedValueOnce(group);
    renderJoin();
    await userEvent.click(screen.getByText('Join meal'));
    expect(await screen.findByRole('alert')).toHaveTextContent('Network down');
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(await screen.findByTestId('group')).toHaveTextContent('group g1');
    expect(mocked.joinGroup).toHaveBeenCalledTimes(2);
  });
});

describe('invite link when logged out', () => {
  it('goes to login first, then joins and lands on the group', async () => {
    setSession(null);
    mocked.login.mockResolvedValue({ access_token: 'a', refresh_token: 'r', token_type: 'bearer', expires_in: 900 });
    mocked.joinGroup.mockResolvedValue(group);
    mocked.getGroup.mockResolvedValue(group);
    mocked.getSuggestions.mockResolvedValue(null);
    mocked.getPick.mockResolvedValue(null);
    mocked.getVotes.mockResolvedValue({ tally: [], catalogTally: [], myVote: null, myVoteVenueId: null, voted: 0, members: 2, decision: null });
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/join/t']}>
          <AppRoutes />
        </MemoryRouter>
      </AuthProvider>,
    );
    expect(mocked.joinGroup).not.toHaveBeenCalled();
    await userEvent.type(screen.getByLabelText('Username'), 'anu');
    await userEvent.type(screen.getByLabelText('Password'), 'secret-pass');
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
    await userEvent.click(await screen.findByText('Join meal'));
    expect(await screen.findByRole('heading', { name: /With dan/ })).toBeInTheDocument();
    expect(mocked.joinGroup).toHaveBeenCalledWith('t');
    expect(mocked.getGroup).toHaveBeenCalledWith('g1');
  });
});

it('previews the meal before live sign-in and waits for explicit consent after login', async () => {
  setSession(null);
  const preview = btoa(JSON.stringify(['Dinner with friends', '2099-03-01T15:00:00.000Z', 1, 'Semma', 'v1', true]));
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/join/t#meal=' + preview]}>
        <AppRoutes live />
      </MemoryRouter>
    </AuthProvider>,
  );
  expect(screen.getByRole('heading', { name: 'Dinner with friends' })).toBeVisible();
  expect(screen.getByText(/Plans may have changed/)).toBeVisible();
  expect(screen.getByText('Meeting at Semma')).toBeVisible();
  expect(screen.queryByText('Join meal')).toBeNull();
  await userEvent.click(screen.getByRole('link', { name: 'Sign in to join' }));
  expect(await screen.findByLabelText('Username')).toBeVisible();
  expect(mocked.joinGroup).not.toHaveBeenCalled();
});

describe('manual itinerary updates', () => {
  const saved = {
    id: 'g1', title: 'Dinner', when: '2099-03-01T15:00:00.000Z', pin: { name: 'Semma' },
    cover: 0, fixed: true, guests: [], reference: '0123456789abcdef01234567', hostName: 'dan',
  };
  function review(fields: Partial<Plan>) {
    return render(<AuthProvider>
      <MemoryRouter initialEntries={['/join/update' + invitePreview({ ...saved, ...fields })]}>
        <Routes>
          <Route path="/join/:token" element={<JoinGroup />} />
          <Route path="/groups/:id" element={<GroupStub />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>);
  }
  afterEach(() => localStorage.removeItem('scooch.plans.v1.anu'));

  it('shows both venues, keeps the group ID and requires acceptance without joining', async () => {
    remember('anu', saved);
    review({ revision: 1, moved: true, pin: { name: 'Thai Diner' } });
    expect(screen.getByText('Moved to Thai Diner')).toBeVisible();
    expect(screen.getByText('Semma')).toBeVisible();
    expect(plans('anu')[0].pin.name).toBe('Semma');
    await userEvent.click(screen.getByText('Replace saved details'));
    expect(screen.getByTestId('group')).toHaveTextContent('group g1');
    expect(plans('anu')[0]).toMatchObject({ id: 'g1', hostName: 'dan', pin: { name: 'Thai Diner' } });
    expect(mocked.joinGroup).not.toHaveBeenCalled();
  });

  it('promotes a saved itinerary to the joined meal, retaining its identity through cancellation', async () => {
    const update = review({ revision: 2 });
    await userEvent.click(screen.getByText('Save details here'));
    const localId = plans('anu')[0].id;
    expect(localId).toMatch(/^invite-/);
    update.unmount();
    mocked.joinGroup.mockResolvedValue(group);
    const joining = render(<AuthProvider>
      <MemoryRouter initialEntries={['/join/token' + invitePreview({ ...saved, revision: 2 })]}>
        <Routes>
          <Route path="/join/:token" element={<JoinGroup />} />
          <Route path="/groups/:id" element={<GroupStub />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>);
    await userEvent.click(screen.getByText('Join meal'));
    expect(await screen.findByTestId('group')).toHaveTextContent('group g1');
    expect(plans('anu')).toMatchObject([{ id: 'g1', localId, revision: 2 }]);
    joining.unmount();
    review({ revision: 3, cancelled: true });
    await userEvent.click(screen.getByText('Save cancellation here'));
    expect(plans('anu')).toMatchObject([{ id: 'g1', localId, revision: 3, cancelled: true }]);
  });

  it.each([true, false])('repairs an existing duplicate, independent of row order (temporary first %s)', localFirst => {
    const old = { ...saved, revision: 2 };
    const cancelled = { ...saved, id: 'invite-old', revision: 3, cancelled: true };
    const other = { ...saved, id: 'g2', reference: 'fedcba9876543210fedcba98' };
    localStorage.setItem('scooch.plans.v1.anu', JSON.stringify([...(localFirst ? [cancelled, old] : [old, cancelled]), other]));
    expect(plans('anu')).toMatchObject([
      { id: 'g1', localId: 'invite-old', revision: 3, cancelled: true },
      { id: 'g2' },
    ]);
    expect(plans('anu')[1].cancelled).toBeUndefined();
    expect(plans('other')).toEqual([]);
  });

  it('keeps separate real groups even if an invitation copies another reference', () => {
    remember('anu', saved);
    remember('anu', { ...saved, id: 'g2' });
    expect(plans('anu').map(p => p.id)).toEqual(['g2', 'g1']);
  });

  it('keeps a cancellation when reopening an older update', async () => {
    remember('anu', saved);
    const view = review({ cancelled: true, revision: 3 });
    await userEvent.click(screen.getByText('Save cancellation here'));
    view.unmount();
    review({ revision: 2 });
    expect(screen.queryByText('Replace saved details')).toBeNull();
    await userEvent.click(screen.getByText('View saved plan'));
    expect(plans('anu')[0].cancelled).toBe(true);
    expect(mocked.joinGroup).not.toHaveBeenCalled();
  });

  it('never replaces a host copy with an incoming snapshot', async () => {
    remember('anu', { ...saved, hosting: true });
    review({ cancelled: true, revision: 90 });
    await userEvent.click(screen.getByText('View saved plan'));
    expect(plans('anu')[0].hosting).toBe(true);
    expect(plans('anu')[0].cancelled).toBeUndefined();
  });

  it('does not use an update without a meal reference as a join token', () => {
    review({ reference: undefined });
    expect(screen.getByText('Incomplete update')).toBeVisible();
    expect(screen.queryByText('Join meal')).toBeNull();
    expect(mocked.joinGroup).not.toHaveBeenCalled();
  });
});
