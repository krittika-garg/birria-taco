import { TabBar } from '../TabBar';
import { useLayoutEffect, useRef } from 'react';
import { Link, Outlet, useLocation, useNavigationType } from 'react-router-dom';

import { enter } from '../motion';

const tabs = [
  ['feed', 'Feed', 'house'],
  ['groups', 'Meals', 'fork-knife'],
  ['list', 'Lists', 'list-numbers'],
  ['me', 'You', 'user-circle'],
  ['search', 'Search', 'magnifying-glass'],
];
const parents: Record<string, string> = {
  want: 'list', browse: 'search', friends: 'me', settings: 'me', rank: 'list', saved: 'list', venue: 'search', nearby: 'search', wrapped: 'me', onboarding: 'me', join: 'groups',
};

export function Tabs() {
  const { pathname } = useLocation();
  const section = pathname.split('/')[1].toLowerCase();
  const index = tabs.findIndex(([path]) => path === (parents[section] ?? section));
  const primary = pathname.toLowerCase() === '/' + tabs[index][0];
  const pop = useNavigationType() === 'POP';
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    document.title = 'Scooch · ' + tabs[index][1];
    enter(root.current!, pop, primary);
  }, [index, pathname, pop, primary]);
  const modal = section === 'rank' || section === 'onboarding' || section === 'wrapped';
  const theme = section === 'groups' ? 'mx pb' : section === 'rank' ? 'pa sc--stacked' : 'pa';
  return <div className="scooch account-ui">
    <div key={primary ? 'tabs' : pathname} ref={root} className="layer">
      <div className={'sc ' + theme} data-theme="light">
        <Outlet key={pathname} />
        {!modal && <>
          <div className="sc__fade" />
          <div className="sc__bottom"><div className="cr-tabbar-wrap">
            <TabBar selected={index} label="Main">
              {tabs.map(([path, name, icon], i) =>
                <Link key={path} to={'/' + path} className={'cr-tab cr-tab--' + path}
                  onClick={e => {
                    if (!primary || index !== i || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    root.current?.querySelector('.screen,.sc__scroll')?.scrollTo({ top: 0 });
                  }}
                  aria-label={name} aria-current={i === index ? 'page' : undefined}>
                  <i className={(i === index ? 'ph-fill' : 'ph') + ' ph-' + icon + ' cr-ico'} aria-hidden="true" />
                  <span>{name}</span>
                </Link>)}
            </TabBar>
          </div></div>
        </>}
      </div>
    </div>
  </div>;
}
