import { BarChart3, Bell, CalendarDays, HelpCircle, LayoutDashboard, ListChecks, LogOut, Mail, Menu, Search, Settings, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useT } from '../i18n/useT';
import type { Key } from '../i18n/translations';
import { useAppDispatch, useAppSelector } from '../store';
import { logout } from '../store/authSlice';
import { loadAll, reset } from '../store/dataSlice';
import { setLang, setSidebar } from '../store/uiSlice';
import Avatar from './Avatar';

const menu = [
  { to: '/', key: 'nav.dashboard', icon: LayoutDashboard, end: true },
  { to: '/tasks', key: 'nav.tasks', icon: ListChecks },
  { to: '/calendar', key: 'nav.calendar', icon: CalendarDays },
  { to: '/analytics', key: 'nav.analytics', icon: BarChart3 },
  { to: '/team', key: 'nav.team', icon: Users },
] as const;

const general = [
  { to: '/settings', key: 'nav.settings', icon: Settings },
  { to: '/help', key: 'nav.help', icon: HelpCircle },
] as const;

function Logo() {
  return (
    <div className="flex items-center gap-2 px-2">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <path d="M17 2 31 10v14L17 32 3 24V10z" fill="#7a35c9" />
        <path d="M22 12c-2-2-9-2-9 3s9 3 9 8-7 5-9 3" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight text-brand-700">GrowSync</span>
    </div>
  );
}

export default function Layout() {
  const { t, lang } = useT();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAppSelector((s) => s.auth.user)!;
  const open = useAppSelector((s) => s.ui.sidebarOpen);
  const openTasks = useAppSelector((s) => s.data.tasks.filter((x) => x.status !== 'ended').length);
  const [q, setQ] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => { dispatch(loadAll()); }, [dispatch]);
  useEffect(() => { dispatch(setSidebar(false)); }, [location.pathname, dispatch]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) { e.preventDefault(); searchRef.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const link = ({ isActive }: { isActive: boolean }) =>
    `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
      isActive ? 'bg-brand-100 text-brand-800 before:absolute before:-left-4 before:top-2 before:h-6 before:w-1 before:rounded-r before:bg-brand-600' : 'text-brand-700/80 hover:bg-brand-50'}`;

  const doLogout = () => { dispatch(logout()); dispatch(reset()); navigate('/login'); };

  return (
    <div className="min-h-screen p-3 lg:flex lg:gap-4 lg:p-4">
      {open && <div className="fixed inset-0 z-30 bg-brand-900/40 lg:hidden" onClick={() => dispatch(setSidebar(false))} aria-hidden="true" />}

      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col overflow-y-auto bg-[#f3f2f6] p-4 pl-6 transition-transform lg:static lg:z-auto lg:w-60 lg:translate-x-0 lg:rounded-3xl lg:pl-4 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 mt-2"><Logo /></div>
        <nav aria-label={t('nav.menu')} className="flex flex-1 flex-col">
          <p className="mb-2 px-3 text-xs font-semibold text-brand-700/60">{t('nav.menu')}</p>
          <ul className="space-y-1">
            {menu.map(({ to, key, icon: Icon, ...rest }) => (
              <li key={to}>
                <NavLink to={to} end={'end' in rest} className={link}>
                  <Icon size={18} /> <span className="flex-1">{t(key as Key)}</span>
                  {to === '/tasks' && openTasks > 0 && <span className="rounded-full bg-brand-700 px-2 py-0.5 text-[11px] font-bold text-white">{openTasks}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="mb-2 mt-8 px-3 text-xs font-semibold text-brand-700/60">{t('nav.general')}</p>
          <ul className="space-y-1">
            {general.map(({ to, key, icon: Icon }) => (
              <li key={to}><NavLink to={to} className={link}><Icon size={18} /> {t(key as Key)}</NavLink></li>
            ))}
            <li>
              <button onClick={doLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-brand-700/80 hover:bg-brand-50">
                <LogOut size={18} /> {t('nav.logout')}
              </button>
            </li>
          </ul>
          <div className="mt-8 rounded-2xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 p-4 text-white">
            <p className="text-sm font-bold">{t('dash.downloadTitle')}</p>
            <p className="mb-4 mt-1 text-[11px] text-white/70">{t('dash.downloadText')}</p>
            <button className="w-full rounded-full bg-brand-400 py-2 text-sm font-semibold hover:bg-brand-300">{t('dash.download')}</button>
          </div>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-3 lg:gap-4">
        <header className="flex items-center gap-2 rounded-2xl bg-[#f3f2f6] p-2 sm:gap-3">
          <button className="rounded-xl p-2 text-brand-700 hover:bg-brand-100 lg:hidden" onClick={() => dispatch(setSidebar(true))} aria-label={t('nav.open')}>
            <Menu size={22} />
          </button>
          <form className="relative min-w-0 flex-1 lg:max-w-md" onSubmit={(e) => { e.preventDefault(); navigate(`/tasks?q=${encodeURIComponent(q)}`); }}>
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-500" aria-hidden="true" />
            <input ref={searchRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('common.search')} aria-label={t('common.search')}
              className="w-full rounded-full border border-brand-200 bg-white py-2.5 pl-10 pr-10 text-sm outline-none focus:border-brand-500" />
            <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-bold text-brand-700 sm:block">/</kbd>
          </form>
          <div className="ml-auto flex items-center gap-2">
            <div className="flex rounded-full bg-white p-0.5 text-xs font-bold" role="group" aria-label={t('common.language')}>
              {(['en', 'de'] as const).map((l) => (
                <button key={l} onClick={() => dispatch(setLang(l))} aria-pressed={lang === l}
                  className={`rounded-full px-2.5 py-1.5 ${lang === l ? 'bg-brand-600 text-white' : 'text-brand-700 hover:bg-brand-50'}`}>{l.toUpperCase()}</button>
              ))}
            </div>
            <button aria-label={t('common.messages')} className="hidden h-9 w-9 place-items-center rounded-full border border-brand-300 bg-white text-brand-700 sm:grid"><Mail size={16} /></button>
            <button aria-label={t('common.notifications')} className="hidden h-9 w-9 place-items-center rounded-full border border-brand-300 bg-white text-brand-700 sm:grid"><Bell size={16} /></button>
            <div className="flex items-center gap-2 pl-1">
              <Avatar name={user.name} size={36} />
              <div className="hidden leading-tight md:block">
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-brand-600/70">{user.email}</p>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 rounded-3xl bg-[#f6f5f8] p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
