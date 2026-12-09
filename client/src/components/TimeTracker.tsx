import { Pause, Play, Square } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useT } from '../i18n/useT';

const pad = (n: number) => String(n).padStart(2, '0');

export default function TimeTracker() {
  const { t } = useT();
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div className="flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 p-5 text-white">
      <h3 className="text-base font-semibold">{t('dash.tracker')}</h3>
      <p className="my-4 text-center text-4xl font-bold tabular-nums sm:text-5xl" aria-live="off">
        {pad(Math.floor(seconds / 3600))}:{pad(Math.floor((seconds % 3600) / 60))}:{pad(seconds % 60)}
      </p>
      <div className="flex justify-center gap-4">
        <button onClick={() => setRunning(!running)} aria-label={running ? t('dash.pause') : t('dash.start')}
          className="grid h-11 w-11 place-items-center rounded-full bg-white text-brand-700 hover:bg-brand-50">
          {running ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        </button>
        <button onClick={() => { setRunning(false); setSeconds(0); }} aria-label={t('dash.stop')}
          className="grid h-11 w-11 place-items-center rounded-full bg-red-500 text-white hover:bg-red-600">
          <Square size={16} fill="currentColor" />
        </button>
      </div>
    </div>
  );
}
