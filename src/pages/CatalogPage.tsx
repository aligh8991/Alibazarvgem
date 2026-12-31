import { useMemo, useState } from 'react';
import { CATALOG_PRODUCTS } from '../data/catalog';
import type { Locale, PackOption, Product, ProductCategory, SubscriptionCadence } from '../types/commerce';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';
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

export function CatalogPage({ locale, dict, onAddProduct }: Props) {
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'featured' | 'asc' | 'desc'>('featured');

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = CATALOG_PRODUCTS.filter((p) => {
      const matchesCat = category === 'all' || p.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${p.name.fa} ${p.name.en} ${p.name.ar} ${p.origin.en} ${p.grade.en}`.toLowerCase();
      return haystack.includes(q);
    });

    if (sort === 'asc') {
      return [...filtered].sort((a, b) => a.packs[1].priceToman - b.packs[1].priceToman);
    }
    if (sort === 'desc') {
      return [...filtered].sort((a, b) => b.packs[1].priceToman - a.packs[1].priceToman);
    }
    return filtered;
  }, [category, search, sort]);

  const filters: { id: 'all' | ProductCategory; labelKey: string }[] = [
    { id: 'all', labelKey: 'filterAll' },
    { id: 'saffron', labelKey: 'filterSaffron' },
    { id: 'olive_oil', labelKey: 'filterOil' },
    { id: 'nuts', labelKey: 'filterNuts' },
    { id: 'dates', labelKey: 'filterDates' }
  ];

  return (
    <main className="container section">
      <div className="section-header">
        <h1 className="section-title">{t(dict, 'navCatalog')}</h1>
        <p className="section-subtitle">{t(dict, 'brandTagline')}</p>
      </div>

      <div className="toolbar">
        <input
          type="search"
          className="search-input"
          placeholder={t(dict, 'searchPlaceholder')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value as 'featured' | 'asc' | 'desc')}
        >
          <option value="featured">{t(dict, 'sortFeatured')}</option>
          <option value="asc">{t(dict, 'sortPriceAsc')}</option>
          <option value="desc">{t(dict, 'sortPriceDesc')}</option>
        </select>
      </div>

      <div className="filter-bar">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter-chip ${category === f.id ? 'active' : ''}`}
            onClick={() => setCategory(f.id)}
          >
            {t(dict, f.labelKey)}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            locale={locale}
            dict={dict}
            onAddToCart={onAddProduct}
          />
        ))}
      </div>
    </main>
  );
}
