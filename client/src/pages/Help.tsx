import PageHeader from '../components/PageHeader';
import { useT } from '../i18n/useT';

export default function Help() {
  const { t } = useT();
  const faq = [['help.q1', 'help.a1'], ['help.q2', 'help.a2'], ['help.q3', 'help.a3']] as const;
  return (
    <>
      <PageHeader title={t('help.title')} subtitle={t('help.subtitle')} />
      <div className="max-w-2xl space-y-3">
        {faq.map(([q, a]) => (
          <details key={q} className="card group !p-4">
            <summary className="cursor-pointer list-none font-semibold text-brand-800 marker:hidden">{t(q)}</summary>
            <p className="mt-2 text-sm leading-relaxed text-brand-700/90">{t(a)}</p>
          </details>
        ))}
        <p className="pt-2 text-sm text-brand-700">{t('help.contact')} <a className="font-semibold underline" href="mailto:support@growsync.app">support@growsync.app</a></p>
      </div>
    </>
  );
}
