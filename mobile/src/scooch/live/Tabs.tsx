import { usePreferences } from './preferences';
import { feedArchive } from './routes';
import { TasteDraft } from '../../components/TasteEditor';
import { TabBar } from '../TabBar';
import { useLayoutEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

import { pullSheet, useNavigationMotion } from './useNavigationMotion';

const tabs = [
  ['feed', 'Feed', 'house'],
  ['groups', 'Meals', 'fork-knife'],
  ['list', 'Lists', 'list-numbers'],
  ['me', 'You', 'user-circle'],
  ['search', 'Search', 'magnifying-glass'],
];
const parents: Record<string, string> = {
  tonight: 'feed', activity: 'feed', album: 'feed', post: 'feed', want: 'list', browse: 'search', friends: 'me', settings: 'me', privacy: 'me', rank: 'list', saved: 'list', venue: 'search', nearby: 'search', wrapped: 'me', onboarding: 'me', join: 'groups',
};

export function Tabs() {
  const { pathname, search, hash, state, key } = useLocation();
  // Search can contain personal comment text. Keep it in the signed-in shell only.
  const archiveSearch = useState({ view: '', text: '' });
  const [filters, setFilters] = useState<Record<string, { to: string; mapKey?: string }>>({});
  const section = pathname.split('/')[1].toLowerCase();
  // A shared detail belongs to the tab it was opened from. Direct links
  // without history state still use that detail's normal parent.
  const origin = tabs.findIndex(([path]) => path === state?.tab);
  const params = new URLSearchParams(search);
  const picks = section === 'search' && params.has('picks');
  const discover = section === 'groups' && pathname.endsWith('/discover');
  const detail = section === 'groups' && !!pathname.split('/')[2];
  const thread = section === 'feed' && (params.has('item') || params.has('post'));
  const archive = section === 'feed' && feedArchive(params);
  const index = archive === 'Saved posts' ? tabs.findIndex(([path]) => path === 'me') : origin >= 0 && (picks || detail || ['album', 'friends', 'privacy', 'venue', 'saved', 'nearby'].includes(section))
    ? origin : tabs.findIndex(([path]) => path === (parents[section] ?? section));
  const primary = !thread && !archive && !picks && (section === 'want' || pathname.toLowerCase() === '/' + tabs[index][0]);
  const map = params.has('map');
  params.delete('map');
  const guide = section === 'list' && params.has('guide') ? hash : '';
  const current = pathname + (params.size ? '?' + params : '') + guide;
  const { root, remember } = useNavigationMotion(primary, section);
  const pages: Record<string, string> = {
    tonight: 'Tonight', activity: 'Activity', album: 'Meal recap', friends: params.has('user') ? 'Profile' : 'Find friends', settings: 'Settings', privacy: 'Privacy',
    post: 'Log a visit', rank: 'Rank a visit', wrapped: 'Your year', join: 'Meal invitation',
    venue: 'Restaurant', saved: 'Restaurant', nearby: 'Nearby notes',
  };
  if (archive) pages.feed = archive;
  if (picks) pages.search = params.has('manage') ? 'Manage Picks' : 'Picks';
  const title = discover ? 'Browse places' : thread ? 'Post' : detail ? 'Meal' : pages[section] ?? tabs[index][1];
  useLayoutEffect(() => {
    document.title = title + ' | Scooch';
  }, [title]);
  const modal = section === 'post' || section === 'rank' || section === 'onboarding' || section === 'wrapped';
  const theme = section === 'groups' ? 'mx pb' : section === 'rank' ? 'pa sc--stacked' : 'pa';
  const display = usePreferences();
  return <div className="scooch account-ui" data-display={display}>
    <div ref={root} className="layer" onClickCapture={remember} onPointerDown={modal ? pullSheet : undefined}>
      <div className={'sc ' + theme} data-theme="light">
        <TasteDraft><Outlet key={pathname} context={archiveSearch} /></TasteDraft>
        {!modal && !discover && section !== 'album' && section !== 'tonight' && <>
          <div className="sc__fade" />
          <div className="sc__bottom"><div className="cr-tabbar-wrap">
            <TabBar selected={index} label="Main">
              {tabs.map(([path, name, icon], i) =>
                <Link key={path} to={i === index && primary ? current : filters[path]?.to ?? '/' + path}
                  state={i !== index && filters[path]?.mapKey ? { mapKey: filters[path].mapKey } : undefined}
                  className={'cr-tab cr-tab--' + path}
                  onClick={e => {
                    if (!primary || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    if (index !== i) {
                      const tab = tabs[index][0];
                      if (tab === 'list' || tab === 'search' || tab === 'feed') {
                        const view = { to: pathname + search + guide, mapKey: map ? state?.mapKey ?? key : undefined };
                        setFilters(old => ({ ...old, [tab]: view }));
                      }
                      return;
                    }
                    if (map) return;
                    e.preventDefault();
                    root.current?.querySelector('.screen,.sc__scroll')?.scrollTo({
                      top: 0, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                    });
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
