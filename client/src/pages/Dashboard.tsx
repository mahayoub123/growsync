import { ArrowUpRight, Plus } from 'lucide-react';
import { ChangeEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { AddMemberModal, AddTaskModal } from '../components/Forms';
import LineChart from '../components/LineChart';
import PageHeader from '../components/PageHeader';
import TimeTracker from '../components/TimeTracker';
import { useT } from '../i18n/useT';
import { useAppDispatch, useAppSelector } from '../store';
import { importTasks } from '../store/dataSlice';

const progress = { completed: 100, inprogress: 70, pending: 20 } as const;

export default function Dashboard() {
  const { t, locale } = useT();
  const dispatch = useAppDispatch();
  const { dashboard, team } = useAppSelector((s) => s.data);
  const [modal, setModal] = useState<'project' | 'member' | null>(null);
  const [msg, setMsg] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const s = dashboard?.stats ?? { total: 0, ended: 0, running: 0, pending: 0 };
  const pct = s.total ? Math.round((s.ended / s.total) * 100) : 0;
  const weekly = dashboard?.weekly ?? [];
  const meeting = dashboard?.meeting;

  const cards = [
    { k: 'total', label: t('dash.total'), value: s.total, bg: 'from-brand-900 to-brand-600', to: '/tasks' },
    { k: 'ended', label: t('dash.ended'), value: s.ended, bg: 'from-brand-700 to-brand-400', to: '/tasks?status=ended' },
    { k: 'running', label: t('dash.running'), value: s.running, bg: 'from-brand-600 to-brand-300', to: '/tasks?status=running' },
    { k: 'pending', label: t('dash.pending'), value: s.pending, bg: 'from-brand-500 to-brand-200', to: '/tasks?status=pending', note: t('dash.onDiscuss') },
  ];

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const n = await dispatch(importTasks(Array.isArray(parsed) ? parsed : parsed.tasks)).unwrap();
      setMsg(`${n} ${t('dash.importOk')}`);
    } catch {
      setMsg(t('dash.importFail'));
    }
  };

  return (
    <>
      <PageHeader title={t('nav.dashboard')} subtitle={t('dash.subtitle')} actions={<>
        <button className="btn-primary" onClick={() => setModal('project')}><Plus size={16} /> {t('common.addProject')}</button>
        <button className="btn-outline" onClick={() => fileRef.current?.click()}>{t('common.importData')}</button>
        <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={onFile} />
      </>} />
      {msg && <p role="status" className="-mt-3 mb-4 text-sm font-medium text-brand-700">{msg}</p>}

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {cards.map((c) => (
          <div key={c.k} className={`relative flex min-h-[8.5rem] flex-col justify-between rounded-3xl bg-gradient-to-br p-4 text-white sm:p-5 ${c.bg}`}>
            <div className="flex items-start justify-between">
              <span className="text-sm font-semibold">{c.label}</span>
              <Link to={c.to} aria-label={`${t('dash.open')}: ${c.label}`} className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand-700 hover:bg-brand-50"><ArrowUpRight size={16} /></Link>
            </div>
            <div>
              <p className="text-5xl font-medium leading-none sm:text-6xl">{c.value}</p>
              {c.note && <p className="mt-1 text-[11px] text-white/80">{c.note}</p>}
            </div>
          </div>
        ))}
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-5">
        <div className="card lg:col-span-3">
          <h2 className="text-lg font-bold text-brand-700">{t('dash.analytics')}</h2>
          <div className="mt-3 grid items-end gap-4 sm:grid-cols-[auto_1fr]">
            <p className="text-brand-700"><span className="text-4xl font-bold">{s.ended}</span>
              <span className="text-xl font-semibold"> / {s.total}</span>
              <span className="block text-sm font-semibold">{t('dash.completed')}</span></p>
            <LineChart values={weekly.map((w) => w.value)} marker={Math.min(3, weekly.length - 1)} markerLabel={`${pct}%`}
              labels={weekly.map((w) => new Date(w.date).toLocaleDateString(locale, { weekday: 'narrow' }))} />
          </div>
        </div>
        <div className="card flex flex-col justify-between gap-4 lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white"><ArrowUpRight size={18} /></span>
            <div className="flex-1"><h2 className="text-sm font-bold text-brand-700">{t('dash.upcoming')}</h2></div>
            {meeting && <p className="text-right text-[11px] font-semibold leading-tight">
              {new Date(meeting.date).toLocaleDateString(locale, { day: 'numeric', month: 'short' })}<br />{meeting.from} – {meeting.to}</p>}
          </div>
          <p className="text-center text-base font-bold">{meeting ? meeting.title : t('dash.noMeeting')}</p>
          {meeting ? (
            <a href={`https://meet.jit.si/growsync-${meeting.id}`} target="_blank" rel="noreferrer" className="btn rounded-full bg-brand-900 text-white hover:bg-brand-800">{t('dash.startMeeting')}</a>
          ) : <span className="btn rounded-full bg-brand-100 text-brand-400">{t('dash.startMeeting')}</span>}
        </div>
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-5">
        <div className="card lg:col-span-3">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-brand-700">{t('dash.team')}</h2>
            <button className="btn-outline px-4 py-2" onClick={() => setModal('member')}><Plus size={16} /> {t('dash.addMember')}</button>
          </div>
          {team.length === 0 ? <p className="py-6 text-center text-sm text-brand-600">{t('dash.noTeam')}</p> : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {team.slice(0, 4).map((m) => (
                <li key={m.id} className="rounded-2xl bg-brand-100/70 p-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={m.name} size={44} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{m.name}</p>
                      <p className="truncate text-[11px] text-brand-700/70">{t('dash.workingOn')} <b>{m.task || m.role}</b></p>
                    </div>
                    <span className="shrink-0 rounded-md bg-brand-300/70 px-2 py-0.5 text-[10px] font-bold text-brand-800">{t(`member.${m.state}`)}</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-brand-200" role="progressbar" aria-valuenow={progress[m.state]} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-full rounded-full bg-brand-600" style={{ width: `${progress[m.state]}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="lg:col-span-2"><TimeTracker /></div>
      </section>

      {modal === 'project' && <AddTaskModal title={t('common.addProject')} onClose={() => setModal(null)} />}
      {modal === 'member' && <AddMemberModal onClose={() => setModal(null)} />}
    </>
  );
}
