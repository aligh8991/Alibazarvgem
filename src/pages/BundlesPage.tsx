import { useState } from 'react';
import { GIFT_BUNDLES } from '../data/bundles';
import type { GiftBundle, Locale } from '../types/commerce';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';
import { formatPrice } from '../utils/currency';

interface Props {
  locale: Locale;
  dict: Dictionary;
  onAddBundle: (bundle: GiftBundle, giftNote: string) => void;
}

export function BundlesPage({ locale, dict, onAddBundle }: Props) {
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <main className="container section">
      <div className="section-header">
        <h1 className="section-title">{t(dict, 'bundlesTitle')}</h1>
        <p className="section-subtitle">{t(dict, 'bundlesSubtitle')}</p>
      </div>

      <div className="bundles-grid">
        {GIFT_BUNDLES.map((bundle) => (
          <article key={bundle.id} className="card">
            <div
              className="card-visual"
              style={{ background: `linear-gradient(135deg, ${bundle.accentColor}, #1d2935)` }}
            >
              <span className="card-emoji">{bundle.icon}</span>
              <span className="card-meta-pill">{t(dict, 'navBundles')}</span>
            </div>
            <div className="card-body">
              <h2 className="card-title">{bundle.name[locale]}</h2>
              <p className="card-desc">{bundle.description[locale]}</p>
              <div className="grade-tag">{bundle.itemsSummary[locale]}</div>
              <input
                type="text"
                className="search-input"
                placeholder={t(dict, 'giftNotePlaceholder')}
                value={notes[bundle.id] ?? ''}
                onChange={(e) => setNotes((prev) => ({ ...prev, [bundle.id]: e.target.value }))}
              />
              <div className="price-row">
                <span className="price-main tabular-nums">
                  {formatPrice(bundle.priceToman, locale, t(dict, 'toman'))}
                </span>
                <span className="price-compare tabular-nums">
                  {formatPrice(bundle.compareAtToman, locale, t(dict, 'toman'))}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onAddBundle(bundle, notes[bundle.id] ?? '')}
              >
                {t(dict, 'addBundle')}
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
