import { useState } from 'react';
import type { GiftBundle, Locale } from '../types/commerce';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';
import { formatPrice } from '../utils/currency';

interface Props {
  bundles: GiftBundle[];
  locale: Locale;
  dict: Dictionary;
  onAddBundle: (bundle: GiftBundle, giftNote: string) => void;
}

export function BundleSection({ bundles, locale, dict, onAddBundle }: Props) {
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <section id="bundles" className="section">
      <div className="section-header">
        <h2 className="section-title">{t(dict, 'bundlesTitle')}</h2>
        <p className="section-subtitle">{t(dict, 'bundlesSubtitle')}</p>
      </div>

      <div className="bundles-grid">
        {bundles.map((bundle) => (
          <article key={bundle.id} className="card">
            <div
              className="card-visual"
              style={{ background: `linear-gradient(135deg, ${bundle.accentColor}, #2b3326)` }}
            >
              <span className="card-emoji" aria-hidden="true">
                {bundle.icon}
              </span>
              <span className="card-meta-pill">{t(dict, 'navBundles')}</span>
            </div>
            <div className="card-body">
              <h3 className="card-title">{bundle.name[locale]}</h3>
              <p className="card-desc">{bundle.description[locale]}</p>
              <div className="card-specs">
                <strong>{bundle.itemsSummary[locale]}</strong>
              </div>
              <input
                type="text"
                className="gift-input"
                placeholder={t(dict, 'giftNotePlaceholder')}
                aria-label={t(dict, 'giftNoteLabel')}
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
    </section>
  );
}
