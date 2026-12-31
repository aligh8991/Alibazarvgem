import type { Locale } from '../types/commerce';

interface Props {
  locale: Locale;
  onChange: (next: Locale) => void;
}

const LANGUAGES: { code: Locale; label: string }[] = [
  { code: 'fa', label: 'فا' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'عر' }
];

export function LanguageSwitcher({ locale, onChange }: Props) {
  return (
    <div className="lang-switcher" role="group" aria-label="Language switcher">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          type="button"
          className={`lang-btn ${locale === lang.code ? 'active' : ''}`}
          onClick={() => onChange(lang.code)}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
