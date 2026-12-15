import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StrictMode } from 'react';
import { MemoryRouter, Route, Routes, useParams } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError, setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { AppRoutes } from '../App';
import { AuthProvider } from '../auth/AuthContext';
import { JoinGroup } from './JoinGroup';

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
    mocked.getVotes.mockResolvedValue({ tally: [], myVote: null, voted: 0, members: 2, decision: null });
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
