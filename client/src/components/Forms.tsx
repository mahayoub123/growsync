import { FormEvent, useState } from 'react';
import { useT } from '../i18n/useT';
import { useAppDispatch } from '../store';
import { addMember, addTask } from '../store/dataSlice';
import type { Status } from '../types';
import Modal from './Modal';

export function AddTaskModal({ onClose, title }: { onClose: () => void; title: string }) {
  const { t } = useT();
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [status, setStatus] = useState<Status>('pending');
  const [due, setDue] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await dispatch(addTask({ title: name.trim(), status, due: due || undefined }));
    onClose();
  };

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label" htmlFor="tname">{t('common.projectName')}</label>
          <input id="tname" className="input" value={name} onChange={(e) => setName(e.target.value)} autoFocus required /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label" htmlFor="tstatus">{t('common.status')}</label>
            <select id="tstatus" className="input" value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              {(['pending', 'running', 'ended'] as Status[]).map((s) => <option key={s} value={s}>{t(`status.${s}`)}</option>)}
            </select></div>
          <div><label className="label" htmlFor="tdue">{t('common.due')}</label>
            <input id="tdue" type="date" className="input" value={due} onChange={(e) => setDue(e.target.value)} /></div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn-outline" onClick={onClose}>{t('common.cancel')}</button>
          <button className="btn-primary">{t('common.add')}</button>
        </div>
      </form>
    </Modal>
  );
}

export function AddMemberModal({ onClose }: { onClose: () => void }) {
  const { t } = useT();
  const dispatch = useAppDispatch();
  const [f, setF] = useState({ name: '', role: '', task: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!f.name.trim()) return;
    await dispatch(addMember(f));
    onClose();
  };

  return (
    <Modal title={t('dash.addMember')} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label" htmlFor="mname">{t('team.memberName')}</label>
          <input id="mname" className="input" value={f.name} onChange={set('name')} autoFocus required /></div>
        <div><label className="label" htmlFor="mrole">{t('team.role')}</label>
          <input id="mrole" className="input" value={f.role} onChange={set('role')} /></div>
        <div><label className="label" htmlFor="mtask">{t('team.task')}</label>
          <input id="mtask" className="input" value={f.task} onChange={set('task')} /></div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn-outline" onClick={onClose}>{t('common.cancel')}</button>
          <button className="btn-primary">{t('common.add')}</button>
        </div>
      </form>
    </Modal>
  );
}
