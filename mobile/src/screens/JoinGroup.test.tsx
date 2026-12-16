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
    expect(screen.getByText('Joining…')).toBeInTheDocument();
    expect(await screen.findByTestId('group')).toHaveTextContent('group g1');
    expect(mocked.joinGroup).toHaveBeenCalledWith('t');
  });

  it('joins once under StrictMode', async () => {
    mocked.joinGroup.mockResolvedValue(group);
    renderJoin(true);
    expect(await screen.findByTestId('group')).toHaveTextContent('group g1');
    expect(mocked.joinGroup).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('says an expired invite has expired', async () => {
    mocked.joinGroup.mockRejectedValue(new ApiError(404, 'Group not found'));
    renderJoin();
    expect(await screen.findByText('This invite has expired')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See your groups' })).toHaveAttribute('href', '/groups');
  });

  it('shows other errors with a retry', async () => {
    mocked.joinGroup.mockRejectedValueOnce(new Error('Network down')).mockResolvedValueOnce(group);
    renderJoin();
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
    // jsdom has no modal dialogs.
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
    await userEvent.type(screen.getByLabelText('Username'), 'anu');
    await userEvent.type(screen.getByLabelText('Password'), 'secret-pass');
    // The sheet's submit button, not the welcome screen's.
    await userEvent.click(screen.getAllByRole('button', { name: 'Log in' }).at(-1)!);
    expect(await screen.findByRole('heading', { name: 'dan’s group' })).toBeInTheDocument();
    expect(mocked.joinGroup).toHaveBeenCalledWith('t');
    expect(mocked.getGroup).toHaveBeenCalledWith('g1');
  });
});
