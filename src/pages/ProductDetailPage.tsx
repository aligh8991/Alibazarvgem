import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATALOG_PRODUCTS } from '../data/catalog';
import type { Locale, PackOption, Product, SubscriptionCadence } from '../types/commerce';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';
import { formatPrice } from '../utils/currency';
import { PackSelector } from '../components/PackSelector';

interface Props {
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

export function ProductDetailPage({ locale, dict, onAddToCart }: Props) {
  const { id } = useParams();
  const product = CATALOG_PRODUCTS.find((p) => p.id === id) ?? CATALOG_PRODUCTS[0];
  const [selectedPack, setSelectedPack] = useState<PackOption>(product.packs[1]);
  const [isSubscription, setIsSubscription] = useState(false);
  const [cadence, setCadence] = useState<SubscriptionCadence>('monthly');

  const finalPrice = isSubscription
    ? Math.round(selectedPack.priceToman * (1 - product.subscriptionDiscountPct / 100))
    : selectedPack.priceToman;

  const triggerAdd = () => {
    onAddToCart({
      product,
      pack: selectedPack,
      isSubscription,
      cadence: isSubscription ? cadence : undefined,
      finalUnitPrice: finalPrice
    });
  };

  return (
    <main className="container section">
      <div className="pdp-layout">
        <div
          className="card"
          style={{
            minHeight: 240,
            background: `linear-gradient(135deg, ${product.accentColor}, #1d2935)`,
            color: '#fff',
            padding: 24,
            justifyContent: 'space-between'
          }}
        >
          <span style={{ fontSize: '3.5rem' }}>{product.icon}</span>
          <div>
            <div className="grade-tag">{product.grade[locale]}</div>
            <p style={{ marginTop: 10 }}>{product.storageNote[locale]}</p>
          </div>
        </div>

        <div className="card card-body">
          <h1 className="card-title" style={{ fontSize: '1.5rem' }}>
            {product.name[locale]}
          </h1>
          <p className="card-desc">{product.description[locale]}</p>

          <div className="card-desc">
            <strong>{t(dict, 'origin')}</strong> {product.origin[locale]} •{' '}
            <strong>{t(dict, 'shelfLife')}</strong> {product.shelfLife[locale]}
          </div>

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
                checked={!isSubscription}
                onChange={() => setIsSubscription(false)}
              />
              <span>{t(dict, 'oneTimePurchase')}</span>
            </label>
            <label className="mode-row">
              <input
                type="radio"
                checked={isSubscription}
                onChange={() => setIsSubscription(true)}
              />
              <span>{t(dict, 'subscribeSave', { discount: product.subscriptionDiscountPct })}</span>
            </label>
            {isSubscription && (
              <select
                className="cadence-select"
                value={cadence}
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
          </div>

          <button type="button" className="btn btn-primary" onClick={triggerAdd}>
            {t(dict, 'addToCart')}
          </button>

          <div className="card-links">
            <Link to="/catalog">← {t(dict, 'navCatalog')}</Link>
            <Link to={`/wholesale?sku=${encodeURIComponent(selectedPack.sku)}`}>
              {t(dict, 'bulkInquiryLink')}
            </Link>
          </div>
        </div>
      </div>

      <div className="sticky-mobile-bar">
        <strong className="tabular-nums">
          {formatPrice(finalPrice, locale, t(dict, 'toman'))}
        </strong>
        <button type="button" className="btn btn-primary" onClick={triggerAdd}>
          {t(dict, 'stickyBuy')}
        </button>
      </div>
    </main>
  );
}
