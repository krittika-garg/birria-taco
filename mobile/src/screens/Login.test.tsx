import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError, setSession } from '../api/client';
import * as endpoints from '../api/endpoints';
import { AppRoutes } from '../App';
import { AuthProvider } from '../auth/AuthContext';
import { Login } from './Login';

vi.mock('../api/endpoints');
const mocked = vi.mocked(endpoints);

const tokens = { access_token: 'a', refresh_token: 'r', token_type: 'bearer' };

beforeEach(() => {
  vi.resetAllMocks();
  mocked.login.mockResolvedValue(tokens as Awaited<ReturnType<typeof endpoints.login>>);
  mocked.register.mockResolvedValue(tokens as Awaited<ReturnType<typeof endpoints.register>>);
});

function Where() {
  const { pathname, search, hash } = useLocation();
  return <p data-testid="where">{pathname + search + hash}</p>;
}

/** Login on its own, opened with the given route state. */
const renderLogin = (state?: unknown, live = false) =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={[{ pathname: '/login', state }]}>
        <Routes>
          <Route path="/login" element={<Login live={live} />} />
          <Route path="*" element={<Where />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );

async function logIn() {
  await userEvent.type(screen.getByLabelText('Username'), 'anu');
  await userEvent.type(screen.getByLabelText('Password'), 'secret-pass');
  await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
}

async function signUp() {
  await userEvent.click(screen.getByRole('button', { name: 'New here? Sign up' }));
  await userEvent.type(screen.getByLabelText('Username'), 'anu');
  await userEvent.type(screen.getByLabelText('Password'), 'secret-pass');
  await userEvent.click(screen.getByRole('button', { name: 'Sign up' }));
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
    await userEvent.click(screen.getByRole('button', { name: 'New here? Sign up' }));
    await userEvent.type(screen.getByLabelText('Username'), 'anu');
    await userEvent.type(screen.getByLabelText('Password'), 'secret-pass');
    await userEvent.click(screen.getByRole('button', { name: 'Sign up' }));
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
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }));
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


describe('live signup', () => {
  it('repairs an invalid handle without sending it, including IME confirmation', async () => {
    renderLogin({ from: '/join/table' }, true);
    await userEvent.click(screen.getByText('New here? Sign up'));
    const name = screen.getByLabelText('Username');
    await userEvent.type(name, 'a!');
    fireEvent.keyDown(name, { key: 'Enter', isComposing: true });
    expect(screen.queryByRole('alert')).toBeNull();
    await userEvent.keyboard('{Enter}');
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('3–30');
    expect(mocked.register).not.toHaveBeenCalled();
    await userEvent.clear(name);
    await userEvent.type(name, 'maya{Enter}');
    expect(screen.getByLabelText('Password')).toHaveFocus();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('keeps the invite after a real collision and does not reuse the signup password for login', async () => {
    const from = '/join/table#meal=Zm9v';
    renderLogin({ from }, true);
    mocked.register.mockRejectedValueOnce(new ApiError(409, 'username taken'));
    await signUp();
    expect(await screen.findByRole('alert')).toHaveTextContent('taken');
    const name = screen.getByLabelText('Username') as HTMLInputElement;
    expect(name).toHaveFocus();
    expect(name.selectionEnd).toBe(3);
    await userEvent.click(screen.getByText('Have an account? Log in'));
    expect(name).toHaveValue('anu');
    expect(screen.getByLabelText('Password')).toHaveValue('');
    expect(screen.getByLabelText('Password')).toHaveFocus();
    await userEvent.keyboard('new-password{Enter}');
    expect(mocked.login).toHaveBeenCalledWith('anu', 'new-password');
    expect(await screen.findByTestId('where')).toHaveTextContent(from);
    expect(mocked.joinGroup).not.toHaveBeenCalled();
  });

  it('returns to a shared guide without revealing its fragment on the login screen', async () => {
    const from = '/list?guide=1#guide=WyJQaXp6YSIsW1sidjEiXV1d';
    renderLogin({ from }, true);
    expect(screen.getByText(/shared dining guide/)).toBeVisible();
    expect(screen.queryByText(/WyJQaXp6/)).toBeNull();
    await signUp();
    expect(await screen.findByTestId('where')).toHaveTextContent(from);
  });

  it.each([
    '/groups/abc#reply=maya&answer=Going&plus=1&schedule=123',
    '/groups/abc#reply=~times&ref=poll&version=1&source=adfe143423765987&revision=1&times=2027-05-01T19%3A30%3A00.000Z',
  ])('keeps a pending reply while changing accounts without exposing its contents', async from => {
    renderLogin({ from }, true);
    expect(screen.getByText('Sign in as the host to review this reply.')).toBeVisible();
    expect(document.body.innerText ?? document.body.textContent).not.toMatch(/maya|Going|adfe1434|2027-05-01/);
    await logIn();
    expect(await screen.findByTestId('where')).toHaveTextContent(from);
  });

  it.each(['/friends?user=maya', '/join/token#meal=Zm9v', '/join/update#meal=Zm9v'])('keeps the original destination %s without taking action', async from => {
    renderLogin({ from }, true);
    if (from.startsWith('/join/update#')) expect(screen.getByText('Sign in to review meal details')).toBeVisible();
    if (!from.startsWith('/join/')) {
      await userEvent.click(screen.getByText('Sign in with username'));
      expect(screen.getByText('Continue to @maya’s profile')).toBeVisible();
    }
    await signUp();
    expect(await screen.findByTestId('where')).toHaveTextContent(from);
    expect(mocked.follow).not.toHaveBeenCalled();
    expect(mocked.joinGroup).not.toHaveBeenCalled();
  });

  it('opens For you in the chosen neighborhood without a prerequisite quiz', async () => {
    mocked.listNeighborhoods.mockResolvedValue([{
      name: 'Greenwich Village', borough: 'Manhattan', code: 'nyc', center: { lat: 40, lon: -74 }, residential: true,
    }]);
    mocked.getFeed.mockResolvedValue([]);
    mocked.getRankings.mockResolvedValue([]);
    mocked.listRestaurants.mockResolvedValue([]);
    mocked.getTasteProfile.mockRejectedValueOnce(new Error('no taste yet'));
    render(<AuthProvider><MemoryRouter initialEntries={['/']}>
      <AppRoutes live />
      <Where />
    </MemoryRouter></AuthProvider>);
    await userEvent.click(screen.getByText('Sign in with username'));
    await signUp();
    expect(mocked.listNeighborhoods).not.toHaveBeenCalled();
    await userEvent.type(await screen.findByLabelText('Find a neighborhood'), 'Greenwich');
    await userEvent.click(await screen.findByText('Greenwich Village'));
    expect(await screen.findByTestId('where')).toHaveTextContent('/feed');
    expect(await screen.findByText(/Around Greenwich Village/)).toBeVisible();
    expect(mocked.getTasteQuiz).not.toHaveBeenCalled();
  });

  it('offers useful destinations before loading quiz data and still lets a slow quiz be skipped', async () => {
    mocked.getTasteQuiz.mockReturnValue(new Promise(() => {}));
    render(<AuthProvider><MemoryRouter initialEntries={['/']}>
      <AppRoutes live />
      <Where />
    </MemoryRouter></AuthProvider>);
    await userEvent.click(screen.getByText('Sign in with username'));
    await signUp();
    expect(await screen.findByText('Welcome, @anu')).toBeVisible();
    expect(screen.getByText('Plan a meal')).toHaveAttribute('href', '/groups?plan=1');
    expect(screen.getByText('Find friends')).toHaveAttribute('href', '/friends');
    expect(mocked.getTasteQuiz).not.toHaveBeenCalled();
    await userEvent.click(screen.getByText('Take the taste quiz'));
    expect(screen.getByText('Skip')).toHaveAttribute('href', '/list');
  });
});

it('can forget a login shortcut without granting access or preloading a password', async () => {
  localStorage.setItem('scooch.rememberHandle', 'maya');
  renderLogin(undefined, true);
  await userEvent.click(screen.getByText('Continue as @maya'));
  expect(screen.getByLabelText('Username')).toHaveValue('maya');
  expect(screen.getByLabelText('Password')).toHaveValue('');
  expect(screen.getByRole('button', { name: 'Log in' })).toBeDisabled();
  await userEvent.click(screen.getByLabelText('Back'));
  await userEvent.click(screen.getByText('Forget username'));
  expect(localStorage.getItem('scooch.rememberHandle')).toBeNull();
  expect(mocked.login).not.toHaveBeenCalled();
});
