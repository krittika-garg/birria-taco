import { NavLink } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

const TABS: { to: string; label: string; icon: IconName }[] = [
  { to: '/list', label: 'List', icon: 'list' },
  { to: '/rank', label: 'Rank', icon: 'rank' },
  { to: '/nearby', label: 'Nearby', icon: 'map' },
  { to: '/groups', label: 'Groups', icon: 'groups' },
  { to: '/me', label: 'Me', icon: 'me' },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {TABS.map((tab) => (
        <NavLink key={tab.to} to={tab.to} className="tab">
          <Icon name={tab.icon} />
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}
