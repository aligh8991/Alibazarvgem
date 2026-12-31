import type { Locale } from '../types/commerce';

export type Dictionary = Record<string, string>;

const FALLBACK_DICT: Dictionary = {
  brandName: 'Harvest Pantry',
  toman: 'Toman'
};

export function getDirection(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'en' ? 'ltr' : 'rtl';
}

export async function loadLocaleDictionary(locale: Locale): Promise<Dictionary> {
  try {
    const res = await fetch(`/locales/${locale}.json`);
    if (!res.ok) return FALLBACK_DICT;
    return (await res.json()) as Dictionary;
  } catch {
    return FALLBACK_DICT;
  }
}

export function t(dict: Dictionary, key: string, vars?: Record<string, string | number>): string {
  let out = dict[key] ?? FALLBACK_DICT[key] ?? key;
  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      out = out.replace(`{${k}}`, String(v));
    });
  }
  return out;
}
