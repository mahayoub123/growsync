import { useAppSelector } from '../store';
import { dictionaries, Key } from './translations';

export function useT() {
  const lang = useAppSelector((s) => s.ui.lang);
  const dict = dictionaries[lang];
  const locale = lang === 'de' ? 'de-DE' : 'en-US';
  return {
    lang,
    locale,
    t: (key: Key) => dict[key],
    err: (code: string | null) => (code ? (dict[`err.${code}` as Key] ?? dict['err.network']) : ''),
  };
}
