import { Link } from 'react-router-dom';
import { CATALOG_PRODUCTS } from '../data/catalog';
import { GIFT_BUNDLES } from '../data/bundles';
import type { Locale, PackOption, Product, SubscriptionCadence } from '../types/commerce';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';
import { formatNumber } from '../utils/currency';
import { ProductCard } from '../components/ProductCard';

interface Props {
  locale: Locale;
  dict: Dictionary;
  onAddProduct: (args: {
    product: Product;
    pack: PackOption;
    isSubscription: boolean;
    cadence?: SubscriptionCadence;
    finalUnitPrice: number;
  }) => void;
}

export function HomePage({ locale, dict, onAddProduct }: Props) {
  return (
    <main className="container">
      <section className="hero">
        <div className="hero-card">
          <span className="hero-badge">{t(dict, 'heroBadge')}</span>
          <h1 className="hero-title">{t(dict, 'heroTitle')}</h1>
          <p className="hero-subtitle">{t(dict, 'heroSubtitle')}</p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn btn-primary">
              {t(dict, 'heroCta')}
            </Link>
            <Link to="/bundles" className="btn btn-outline-light">
              {t(dict, 'heroSecondary')}
            </Link>
          </div>
        </div>

        <div className="trust-strip">
          <div className="trust-box">
            <strong>{t(dict, 'trustCatalogTitle')}</strong>
            <span>{t(dict, 'trustCatalogDesc')}</span>
          </div>
          <div className="trust-box">
            <strong>{t(dict, 'trustSubsTitle')}</strong>
            <span>{t(dict, 'trustSubsDesc')}</span>
          </div>
          <div className="trust-box">
            <strong>{t(dict, 'trustWholesaleTitle')}</strong>
            <span>{t(dict, 'trustWholesaleDesc')}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">{t(dict, 'navCatalog')}</h2>
          <p className="section-subtitle">{t(dict, 'brandTagline')}</p>
        </div>
        <div className="products-grid">
          {CATALOG_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              locale={locale}
              dict={dict}
              onAddToCart={onAddProduct}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">{t(dict, 'bundlesTitle')}</h2>
          <p className="section-subtitle">
            {t(dict, 'bundlesPreviewDesc', { count: formatNumber(GIFT_BUNDLES.length, locale) })}
          </p>
        </div>
        <div className="hero-actions">
          <Link to="/bundles" className="btn btn-primary">
            {t(dict, 'heroSecondary')}
          </Link>
          <Link to="/wholesale" className="btn btn-outline-slate">
            {t(dict, 'navWholesale')}
          </Link>
        </div>
      </section>
    </main>
  );
}
