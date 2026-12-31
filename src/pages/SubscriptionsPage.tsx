import { CATALOG_PRODUCTS } from '../data/catalog';
import type { Locale } from '../types/commerce';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';
import { Link } from 'react-router-dom';

interface Props {
  locale: Locale;
  dict: Dictionary;
}

export function SubscriptionsPage({ locale, dict }: Props) {
  return (
    <main className="container section">
      <div className="section-header">
        <h1 className="section-title">{t(dict, 'subsTitle')}</h1>
        <p className="section-subtitle">{t(dict, 'subsSubtitle')}</p>
      </div>

      <div className="products-grid">
        {CATALOG_PRODUCTS.map((p) => (
          <article key={p.id} className="card card-body">
            <span className="grade-tag">
              {t(dict, 'subscribeSave', { discount: p.subscriptionDiscountPct })}
            </span>
            <h2 className="card-title">{p.name[locale]}</h2>
            <p className="card-desc">{p.description[locale]}</p>
            <Link to={`/products/${p.id}`} className="btn btn-primary">
              {t(dict, 'viewDetails')}
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
