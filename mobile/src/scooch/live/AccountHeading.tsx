import { Link, useLocation, useNavigate } from 'react-router-dom';
import { returnTo } from '../../auth/returnTo';

function parent(from: string | null, directory: boolean, feed: boolean) {
  if (!directory && from?.startsWith('/friends?user=')) return [from, 'Profile'];
  if (directory) return ['/friends', 'Friends'];
  if (from === '/search' || from?.startsWith('/search?')) return [from, 'Search'];
  if (from === '/me') return [from, 'You'];
  if (from === '/tonight') return [from, 'Tonight'];
  if (from === '/privacy') return [from, 'Privacy'];
  if (from === '/settings') return [from, 'Settings'];
  if (from === '/activity') return ['/activity', 'Activity'];
  if (from?.startsWith('/feed?')) {
    const params = new URLSearchParams(from.slice(6));
    if (params.has('item') || params.has('post')) return [from, 'Feed'];
    if (params.has('following')) return [from, 'Following'];
    if (params.has('comments')) return [from, 'Comments'];
    if (params.has('saved') || params.has('liked')) return [from, 'Saved'];
  }
  return feed || from === '/feed' ? ['/feed', 'Feed'] : ['/me', 'You'];
}

export function Heading({ title, fallback }: { title: string; fallback?: string }) {
  const { state, pathname } = useLocation();
  const navigate = useNavigate();
  const feed = ['/activity', '/feed', '/tonight'].includes(pathname.toLowerCase());
  const [back, label] = parent(returnTo(state) ?? fallback ?? (pathname === '/privacy' ? '/settings' : null), state?.directory, feed);
  return <header className="account-heading parent-heading">
    <Link to={back} replace aria-label={feed ? 'Back to ' + (label === 'Activity' ? 'activity' : label) : 'Back'} aria-description={feed ? undefined : label}
      onClick={event => {
        if (state?.returnBack && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
          event.preventDefault();
          navigate(-1);
        }
      }}><i className="ph ph-caret-left" aria-hidden="true" />{label}</Link>
    <h1>{title}</h1>
  </header>;
}
