import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AddTaskModal } from '../components/Forms';
import PageHeader from '../components/PageHeader';
import { useT } from '../i18n/useT';
import { useAppDispatch, useAppSelector } from '../store';
import { removeTask, setTaskStatus } from '../store/dataSlice';
import type { Status } from '../types';

const filters = ['all', 'pending', 'running', 'ended'] as const;
const dot: Record<Status, string> = { ended: 'bg-brand-800', running: 'bg-brand-500', pending: 'bg-brand-300' };

export default function Tasks() {
  const { t, locale } = useT();
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((s) => s.data.tasks);
  const [params, setParams] = useSearchParams();
  const [adding, setAdding] = useState(false);
  const filter = (params.get('status') ?? 'all') as (typeof filters)[number];
  const q = (params.get('q') ?? '').toLowerCase();

  const list = tasks.filter((x) => (filter === 'all' || x.status === filter) && x.title.toLowerCase().includes(q));
  const pick = (f: string) => {
    const next = new URLSearchParams(params);
    f === 'all' ? next.delete('status') : next.set('status', f);
    setParams(next);
  };

  return (
    <>
      <PageHeader title={t('tasks.title')} subtitle={t('tasks.subtitle')}
        actions={<button className="btn-primary" onClick={() => setAdding(true)}><Plus size={16} /> {t('tasks.new')}</button>} />
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={t('common.status')}>
        {filters.map((f) => (
          <button key={f} onClick={() => pick(f)} aria-pressed={filter === f}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${filter === f ? 'bg-brand-600 text-white' : 'bg-white text-brand-700 hover:bg-brand-100'}`}>
            {f === 'all' ? t('common.all') : t(`status.${f}`)}
          </button>
        ))}
        {q && <span className="self-center text-sm text-brand-600">“{params.get('q')}”</span>}
      </div>
      {list.length === 0 ? <p className="card text-center text-sm text-brand-600">{t('tasks.empty')}</p> : (
        <ul className="space-y-2">
          {list.map((task) => (
            <li key={task.id} className="card flex flex-wrap items-center gap-3 !p-4">
              <span className={`h-3 w-3 shrink-0 rounded-full ${dot[task.status]}`} aria-hidden="true" />
              <div className="min-w-0 flex-1 basis-40">
                <p className={`truncate font-semibold ${task.status === 'ended' ? 'text-brand-600/70 line-through' : ''}`}>{task.title}</p>
                <p className="text-xs text-brand-600/70">{t('common.due')}: {new Date(task.due).toLocaleDateString(locale)}</p>
              </div>
              <select aria-label={t('common.status')} value={task.status} className="input !w-auto !py-1.5"
                onChange={(e) => dispatch(setTaskStatus({ id: task.id, status: e.target.value as Status }))}>
                {(['pending', 'running', 'ended'] as Status[]).map((s) => <option key={s} value={s}>{t(`status.${s}`)}</option>)}
              </select>
              <button onClick={() => dispatch(removeTask(task.id))} aria-label={`${t('common.delete')}: ${task.title}`} className="rounded-full p-2 text-brand-600 hover:bg-brand-100"><Trash2 size={16} /></button>
            </li>
          ))}
        </ul>
      )}
      {adding && <AddTaskModal title={t('tasks.new')} onClose={() => setAdding(false)} />}
    </>
  );
}
