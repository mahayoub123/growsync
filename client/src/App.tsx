import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { useT } from './i18n/useT';
import Analytics from './pages/Analytics';
import Calendar from './pages/Calendar';
import Dashboard from './pages/Dashboard';
import Help from './pages/Help';
import { Login, Signup } from './pages/Auth';
import Settings from './pages/Settings';
import Tasks from './pages/Tasks';
import Team from './pages/Team';
import { useAppDispatch, useAppSelector } from './store';
import { fetchMe } from './store/authSlice';

export default function App() {
  const dispatch = useAppDispatch();
  const { t, lang } = useT();
  const { token, user, ready } = useAppSelector((s) => s.auth);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { if (token && !user) dispatch(fetchMe()); }, [dispatch, token, user]);

  if (!ready) {
    return <div className="grid min-h-screen place-items-center text-brand-700">{t('common.loading')}</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <Signup />} />
      <Route element={user ? <Layout /> : <Navigate to="/login" replace />}>
        <Route index element={<Dashboard />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="team" element={<Team />} />
        <Route path="settings" element={<Settings />} />
        <Route path="help" element={<Help />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
