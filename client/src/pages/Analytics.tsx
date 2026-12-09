import LineChart from '../components/LineChart';
import PageHeader from '../components/PageHeader';
import { useT } from '../i18n/useT';
import { useAppSelector } from '../store';
import type { Status } from '../types';

const bars: Record<Status, string> = { ended: 'bg-brand-800', running: 'bg-brand-500', pending: 'bg-brand-300' };

export default function Analytics() {
  const { t, locale } = useT();
  const dashboard = useAppSelector((s) => s.data.dashboard);
  const s = dashboard?.stats ?? { total: 0, ended: 0, running: 0, pending: 0 };
  const pct = s.total ? Math.round((s.ended / s.total) * 100) : 0;
  const weekly = dashboard?.weekly ?? [];

  return (
    <>
      <PageHeader title={t('analytics.title')} subtitle={t('analytics.subtitle')} />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card flex flex-col items-center justify-center text-center">
          <h2 className="mb-4 font-bold text-brand-700">{t('analytics.rate')}</h2>
          <div className="relative h-36 w-36">
            <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" role="img" aria-label={`${pct}%`}>
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#ece0fc" strokeWidth="3.5" />
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#7a35c9" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${pct} 100`} />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-3xl font-extrabold text-brand-800">{pct}%</span>
          </div>
          <p className="mt-3 text-sm text-brand-600">{s.ended} / {s.total} {t('dash.completed')}</p>
        </div>
        <div className="card lg:col-span-2">
          <h2 className="mb-4 font-bold text-brand-700">{t('analytics.byStatus')}</h2>
          <ul className="space-y-4">
            {(['ended', 'running', 'pending'] as Status[]).map((k) => (
              <li key={k}>
                <div className="mb-1 flex justify-between text-sm font-semibold"><span>{t(`status.${k}`)}</span><span>{s[k]}</span></div>
                <div className="h-3 overflow-hidden rounded-full bg-brand-100">
                  <div className={`h-full rounded-full ${bars[k]}`} style={{ width: `${s.total ? (s[k] / s.total) * 100 : 0}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card lg:col-span-3">
          <h2 className="mb-3 font-bold text-brand-700">{t('analytics.weekly')}</h2>
          <LineChart values={weekly.map((w) => w.value)} labels={weekly.map((w) => new Date(w.date).toLocaleDateString(locale, { weekday: 'short' }))} />
        </div>
      </div>
    </>
  );
}
