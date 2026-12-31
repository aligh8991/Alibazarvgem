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

export function BundleSection({ locale, dict, onAddBundle }: Props) {
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <section className="section" id="bundles">
      <div className="section-header">
        <div>
          <h2 className="section-title">{t(dict, 'bundlesTitle')}</h2>
          <p className="section-subtitle">{t(dict, 'bundlesSubtitle')}</p>
        </div>
      </div>

      <div className="bundles-grid">
        {GIFT_BUNDLES.map((bundle) => (
          <article key={bundle.id} className="card">
            <div className="card-media">
              <img src={bundle.imageSrc} alt={bundle.name[locale]} loading="lazy" />
              <span className="card-origin-chip">{t(dict, 'navBundles')}</span>
            </div>

            <div className="card-body">
              <h3 className="card-title">{bundle.name[locale]}</h3>
              <p className="card-desc">{bundle.description[locale]}</p>
              <div className="grade-tag">{bundle.itemsSummary[locale]}</div>

              <label className="field-label">
                <span>{t(dict, 'giftNoteLabel')}</span>
                <input
                  type="text"
                  className="search-input"
                  placeholder={t(dict, 'giftNotePlaceholder')}
                  value={notes[bundle.id] ?? ''}
                  onChange={(e) =>
                    setNotes((prev) => ({ ...prev, [bundle.id]: e.target.value }))
                  }
                />
              </label>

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
