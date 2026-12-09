import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { useT } from '../i18n/useT';
import { useAppSelector } from '../store';

const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

export default function Calendar() {
  const { t, locale } = useT();
  const { tasks, meetings } = useAppSelector((s) => s.data);
  const [cursor, setCursor] = useState(() => { const d = new Date(); d.setDate(1); return d; });

  const events = useMemo(() => {
    const map: Record<string, { label: string; meeting: boolean }[]> = {};
    tasks.forEach((x) => (map[key(new Date(x.due))] ??= []).push({ label: x.title, meeting: false }));
    meetings.forEach((m) => (map[key(new Date(m.date))] ??= []).push({ label: `${m.from} ${m.title}`, meeting: true }));
    return map;
  }, [tasks, meetings]);

  const offset = (cursor.getDay() + 6) % 7; // week starts on Monday
  const days = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((offset + days) / 7) * 7 }, (_, i) => (i >= offset && i < offset + days ? i - offset + 1 : 0));
  const todayKey = key(new Date());
  const move = (n: number) => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + n, 1));
  const weekdays = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: 'short' }));

  return (
    <>
      <PageHeader title={t('calendar.title')} subtitle={t('calendar.subtitle')} actions={<div className="flex items-center gap-2">
        <button className="rounded-full bg-white p-2 text-brand-700 hover:bg-brand-100" onClick={() => move(-1)} aria-label={t('calendar.prev')}><ChevronLeft size={18} /></button>
        <span className="min-w-36 text-center font-bold capitalize">{cursor.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}</span>
        <button className="rounded-full bg-white p-2 text-brand-700 hover:bg-brand-100" onClick={() => move(1)} aria-label={t('calendar.next')}><ChevronRight size={18} /></button>
      </div>} />
      <div className="overflow-x-auto">
        <div className="card min-w-[640px] !p-3">
          <div className="grid grid-cols-7 gap-1 pb-2 text-center text-xs font-semibold text-brand-600">{weekdays.map((w) => <span key={w}>{w}</span>)}</div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((day, i) => {
              const k = day ? key(new Date(cursor.getFullYear(), cursor.getMonth(), day)) : '';
              const list = events[k] ?? [];
              return (
                <div key={i} className={`min-h-24 rounded-xl p-1.5 ${day ? 'bg-brand-50' : ''} ${k === todayKey ? 'ring-2 ring-brand-500' : ''}`}>
                  {day > 0 && <>
                    <p className={`mb-1 text-xs font-bold ${k === todayKey ? 'text-brand-600' : 'text-brand-800'}`}>{day}</p>
                    {list.slice(0, 2).map((ev, j) => (
                      <p key={j} title={ev.label} className={`mb-0.5 truncate rounded px-1.5 py-0.5 text-[10px] font-semibold ${ev.meeting ? 'bg-brand-800 text-white' : 'bg-brand-200 text-brand-800'}`}>{ev.label}</p>
                    ))}
                    {list.length > 2 && <p className="text-[10px] font-semibold text-brand-600">+{list.length - 2}</p>}
                  </>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
