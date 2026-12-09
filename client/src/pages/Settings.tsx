import { FormEvent, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { useT } from '../i18n/useT';
import { useAppDispatch, useAppSelector } from '../store';
import { updateName } from '../store/authSlice';
import { setLang } from '../store/uiSlice';
import type { Lang } from '../types';

export default function Settings() {
  const { t, lang } = useT();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user)!;
  const [name, setName] = useState(user.name);
  const [saved, setSaved] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) { await dispatch(updateName(name.trim())); setSaved(true); }
  };

  return (
    <>
      <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />
      <form onSubmit={submit} className="card max-w-xl space-y-4">
        <h2 className="font-bold text-brand-700">{t('settings.profile')}</h2>
        <div><label className="label" htmlFor="sname">{t('common.name')}</label>
          <input id="sname" className="input" value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} required /></div>
        <div><label className="label" htmlFor="semail">{t('common.email')}</label>
          <input id="semail" className="input bg-brand-50" value={user.email} readOnly /></div>
        <div><label className="label" htmlFor="slang">{t('common.language')}</label>
          <select id="slang" className="input" value={lang} onChange={(e) => dispatch(setLang(e.target.value as Lang))}>
            <option value="en">English</option><option value="de">Deutsch</option>
          </select></div>
        <div className="flex items-center gap-4">
          <button className="btn-primary">{t('common.save')}</button>
          {saved && <p role="status" className="text-sm font-medium text-brand-700">{t('settings.saved')}</p>}
        </div>
      </form>
    </>
  );
}
