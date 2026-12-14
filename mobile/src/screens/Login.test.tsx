import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { AppRoutes } from '../App';
import { AuthProvider } from '../auth/AuthContext';
import { Login } from './Login';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const tokens = { access_token: 'a', refresh_token: 'r', token_type: 'bearer' };

beforeEach(() => {
  vi.resetAllMocks();
  // jsdom has no modal dialogs.
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
  mocked.login.mockResolvedValue(tokens as Awaited<ReturnType<typeof endpoints.login>>);
  mocked.register.mockResolvedValue(tokens as Awaited<ReturnType<typeof endpoints.register>>);
});

function Where() {
  const { pathname, search } = useLocation();
  return <p data-testid="where">{pathname + search}</p>;
}

/** Login on its own, opened with the given route state. */
const renderLogin = (state?: unknown) =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={[{ pathname: '/login', state }]}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Where />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );

async function logIn() {
  await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
  await userEvent.type(screen.getByLabelText('Username'), 'anu');
  await userEvent.type(screen.getByLabelText('Password'), 'secret-pass');
  // The sheet's submit button, not the welcome screen's.
  await userEvent.click(screen.getAllByRole('button', { name: 'Log in' }).at(-1)!);
}

async function signUp() {
  await userEvent.click(screen.getByRole('button', { name: 'Sign up' }));
  await userEvent.type(screen.getByLabelText('Username'), 'anu');
  await userEvent.type(screen.getByLabelText('Password'), 'secret-pass');
  await userEvent.click(screen.getAllByRole('button', { name: 'Sign up' }).at(-1)!);
}

describe('Login', () => {
  it('goes to the list by default', async () => {
    renderLogin();
    await logIn();
    expect(await screen.findByTestId('where')).toHaveTextContent(/^\/list$/);
    expect(mocked.login).toHaveBeenCalledWith('anu', 'secret-pass');
  });

  it('returns to the page the guard remembered', async () => {
    renderLogin({ from: '/join/abc123?x=1' });
    await logIn();
    expect(await screen.findByTestId('where')).toHaveTextContent('/join/abc123?x=1');
  });

  it('returns there after signing up too', async () => {
    renderLogin({ from: '/join/abc123' });
    await userEvent.click(screen.getByRole('button', { name: 'Sign up' }));
    await userEvent.type(screen.getByLabelText('Username'), 'anu');
    await userEvent.type(screen.getByLabelText('Password'), 'secret-pass');
    await userEvent.click(screen.getAllByRole('button', { name: 'Sign up' }).at(-1)!);
    expect(await screen.findByTestId('where')).toHaveTextContent('/join/abc123');
  });

  it('sends a brand-new account to the taste quiz', async () => {
    renderLogin();
    await signUp();
    expect(await screen.findByTestId('where')).toHaveTextContent(/^\/onboarding$/);
    expect(mocked.register).toHaveBeenCalledWith('anu', 'secret-pass');
  });

  it('lets a pending invite win over the taste quiz', async () => {
    renderLogin({ from: '/join/abc' });
    await signUp();
    expect(await screen.findByTestId('where')).toHaveTextContent(/^\/join\/abc$/);
  });

  it.each(['/list', '/groups', '/me'])('sends a new account to the quiz even when from is %s', async (from) => {
    renderLogin({ from });
    await signUp();
    expect(await screen.findByTestId('where')).toHaveTextContent(/^\/onboarding$/);
  });

  it('returns a logging-in user to where they were', async () => {
    renderLogin({ from: '/groups' });
    await logIn();
    expect(await screen.findByTestId('where')).toHaveTextContent(/^\/groups$/);
  });

  it('never sends an existing user logging in to the quiz', async () => {
    renderLogin();
    await logIn();
    expect(await screen.findByTestId('where')).toHaveTextContent(/^\/list$/);
  });

  it('goes to the list when logging in after a failed sign-up', async () => {
    mocked.register.mockRejectedValue(new Error('Username taken'));
    renderLogin();
    await signUp();
    expect(await screen.findByRole('alert')).toHaveTextContent('Username taken');
    await userEvent.click(screen.getByRole('button', { name: 'Have an account? Log in' }));
    await userEvent.click(screen.getAllByRole('button', { name: 'Log in' }).at(-1)!);
    expect(await screen.findByTestId('where')).toHaveTextContent(/^\/list$/);
    expect(mocked.login).toHaveBeenCalledWith('anu', 'secret-pass');
  });

  it.each(['//evil.example/x', '/\\evil.example', '/%2F%2Fevil.example', 'javascript:alert(1)'])(
    'ignores the unsafe return path %s',
    async (from) => {
      renderLogin({ from });
      await logIn();
      expect(await screen.findByTestId('where')).toHaveTextContent(/^\/list$/);
    },
  );

  it('sends a logged-in visitor straight on', () => {
    setSession({ username: 'anu', accessToken: 'a', refreshToken: 'r' });
    renderLogin({ from: '/groups' });
    expect(screen.getByTestId('where')).toHaveTextContent('/groups');
  });
});

describe('login guard', () => {
  it('sends a logged-out visitor to login and back to the page they wanted', async () => {
    mocked.listGroups.mockResolvedValue([]);
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/groups']}>
          <AppRoutes />
        </MemoryRouter>
      </AuthProvider>,
    );
    expect(screen.getByRole('button', { name: 'Log in' })).toBeInTheDocument();
    await logIn();
    expect(await screen.findByRole('heading', { name: 'Groups' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Log in' })).toBeNull();
  });

  it('sends a sign-up that started at "/" to the taste quiz', async () => {
    // "/" redirects to /list, so the guard sends the visitor to login with from="/list".
    mocked.getTasteQuiz.mockReturnValue(new Promise(() => {}));
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/']}>
          <AppRoutes />
          <Where />
        </MemoryRouter>
      </AuthProvider>,
    );
    expect(screen.getByRole('button', { name: 'Log in' })).toBeInTheDocument();
    await signUp();
    expect(await screen.findByText('Loading the quiz…')).toBeInTheDocument();
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/onboarding$/);
    expect(mocked.listRestaurants).not.toHaveBeenCalled();
  });
});
