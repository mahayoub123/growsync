import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import Avatar from '../components/Avatar';
import { AddMemberModal } from '../components/Forms';
import PageHeader from '../components/PageHeader';
import { useT } from '../i18n/useT';
import { useAppDispatch, useAppSelector } from '../store';
import { removeMember } from '../store/dataSlice';

export default function Team() {
  const { t } = useT();
  const dispatch = useAppDispatch();
  const team = useAppSelector((s) => s.data.team);
  const [adding, setAdding] = useState(false);

  return (
    <>
      <PageHeader title={t('team.title')} subtitle={t('team.subtitle')}
        actions={<button className="btn-primary" onClick={() => setAdding(true)}><Plus size={16} /> {t('dash.addMember')}</button>} />
      {team.length === 0 ? <p className="card text-center text-sm text-brand-600">{t('dash.noTeam')}</p> : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {team.map((m) => (
            <li key={m.id} className="card flex items-start gap-4">
              <Avatar name={m.name} size={52} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{m.name}</p>
                <p className="truncate text-sm text-brand-600">{m.role}</p>
                {m.task && <p className="mt-2 truncate text-xs text-brand-700/80">{t('team.task')}: <b>{m.task}</b></p>}
                <span className="mt-2 inline-block rounded-md bg-brand-100 px-2 py-0.5 text-[11px] font-bold text-brand-800">{t(`member.${m.state}`)}</span>
              </div>
              <button onClick={() => dispatch(removeMember(m.id))} aria-label={`${t('team.remove')}: ${m.name}`} className="rounded-full p-2 text-brand-600 hover:bg-brand-100"><Trash2 size={16} /></button>
            </li>
          ))}
        </ul>
      )}
      {adding && <AddMemberModal onClose={() => setAdding(false)} />}
    </>
  );
}
