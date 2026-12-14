import { motion } from 'motion/react';
import { NavLink, useLocation } from 'react-router-dom';
import { spring } from '../motion';
import { Icon, type IconName } from './Icon';

const TABS: { to: string; label: string; icon: IconName }[] = [
  { to: '/list', label: 'List', icon: 'list' },
  { to: '/rank', label: 'Rank', icon: 'rank' },
  { to: '/nearby', label: 'Nearby', icon: 'map' },
  { to: '/groups', label: 'Groups', icon: 'groups' },
  { to: '/me', label: 'Me', icon: 'me' },
];

export function BottomNav() {
  const { pathname } = useLocation();
  const current = TABS.findIndex((tab) => tab.to === pathname);
  // Palate Wrapped is full screen.
  if (pathname === '/wrapped') return null;

  return (
    <nav className="bottom-nav" aria-label="Main">
      <motion.span className="tab-on" initial={false} animate={{ x: `${current * 100}%` }} transition={spring.snappy} />
      {TABS.map((tab) => (
        <NavLink key={tab.to} to={tab.to} className="tab">
          <Icon name={tab.icon} size={24} />
          <span>{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
