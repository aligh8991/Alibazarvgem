import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Locale, PackOption, Product, SubscriptionCadence } from '../types/commerce';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';
import { formatPrice } from '../utils/currency';
import { PackSelector } from './PackSelector';

interface Props {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  onAddToCart: (args: {
    product: Product;
    pack: PackOption;
    isSubscription: boolean;
    cadence?: SubscriptionCadence;
    finalUnitPrice: number;
  }) => void;
}

export function ProductCard({ product, locale, dict, onAddToCart }: Props) {
  const [selectedPack, setSelectedPack] = useState<PackOption>(product.packs[1]);
  const [isSubscription, setIsSubscription] = useState(false);
  const [cadence, setCadence] = useState<SubscriptionCadence>('monthly');
  const [justAdded, setJustAdded] = useState(false);

  const discountedPrice = Math.round(
    selectedPack.priceToman * (1 - product.subscriptionDiscountPct / 100)
  );
  const finalPrice = isSubscription ? discountedPrice : selectedPack.priceToman;

  const handleAdd = () => {
    onAddToCart({
      product,
      pack: selectedPack,
      isSubscription,
      cadence: isSubscription ? cadence : undefined,
      finalUnitPrice: finalPrice
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="card">
      <div
        className="card-visual"
        style={{ background: `linear-gradient(135deg, ${product.accentColor}, #1d2935)` }}
      >
        <span className="card-emoji" aria-hidden="true">
          {product.icon}
        </span>
        <span className="card-meta-pill">{product.origin[locale]}</span>
      </div>

      <div className="card-body">
        <span className="grade-tag">{product.grade[locale]}</span>
        <h3 className="card-title">{product.name[locale]}</h3>
        <p className="card-desc">{product.description[locale]}</p>

        <PackSelector
          packs={product.packs}
          selectedPackId={selectedPack.id}
          locale={locale}
          dict={dict}
          onSelect={setSelectedPack}
        />

        <div className="purchase-mode">
          <label className="mode-row">
            <input
              type="radio"
              name={`mode-${product.id}`}
              checked={!isSubscription}
              onChange={() => setIsSubscription(false)}
            />
            <span>{t(dict, 'oneTimePurchase')}</span>
          </label>
          <label className="mode-row">
            <input
              type="radio"
              name={`mode-${product.id}`}
              checked={isSubscription}
              onChange={() => setIsSubscription(true)}
            />
            <span>{t(dict, 'subscribeSave', { discount: product.subscriptionDiscountPct })}</span>
          </label>
          {isSubscription && (
            <select
              className="cadence-select"
              value={cadence}
              aria-label={t(dict, 'cadenceLabel')}
              onChange={(e) => setCadence(e.target.value as SubscriptionCadence)}
            >
              <option value="biweekly">{t(dict, 'cadenceBiweekly')}</option>
              <option value="monthly">{t(dict, 'cadenceMonthly')}</option>
              <option value="quarterly">{t(dict, 'cadenceQuarterly')}</option>
            </select>
          )}
        </div>

        <div className="price-row">
          <span className="price-main tabular-nums">
            {formatPrice(finalPrice, locale, t(dict, 'toman'))}
          </span>
          {isSubscription && (
            <span className="price-compare tabular-nums">
              {formatPrice(selectedPack.priceToman, locale, t(dict, 'toman'))}
            </span>
          )}
        </div>

        <button type="button" className="btn btn-primary" onClick={handleAdd}>
          {justAdded ? t(dict, 'addedToCart') : t(dict, 'addToCart')}
        </button>

        <div className="card-links">
          <Link to={`/products/${product.id}`}>{t(dict, 'viewDetails')}</Link>
          <Link to={`/wholesale?sku=${encodeURIComponent(selectedPack.sku)}`}>
            {t(dict, 'bulkInquiryLink')}
          </Link>
        </div>
      </div>
    </article>
  );
}
