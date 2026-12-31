import type { Locale } from '../types/commerce';

const NUMBER_LOCALE_MAP: Record<Locale, string> = {
  fa: 'fa-IR',
  en: 'en-US',
  ar: 'ar-SA'
};

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(NUMBER_LOCALE_MAP[locale]).format(Math.round(value));
}

export function formatPrice(amountToman: number, locale: Locale, unitLabel: string): string {
  return `${formatNumber(amountToman, locale)} ${unitLabel}`;
}
