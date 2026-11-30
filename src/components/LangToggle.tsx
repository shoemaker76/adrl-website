import { useLang, type Lang } from '../lib/i18n';

const options: { lang: Lang; label: string; name: string }[] = [
  { lang: 'pt', label: 'PT', name: 'Português' },
  { lang: 'en', label: 'EN', name: 'English' },
];

/** PT | EN switch, shown to the right of the theme switch. */
export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label={lang === 'en' ? 'Language' : 'Idioma'}>
      {options.map((o) => (
        <button key={o.lang} type="button" lang={o.lang} aria-pressed={lang === o.lang} title={o.name} onClick={() => setLang(o.lang)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
