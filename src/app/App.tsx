import { useEffect, useMemo, useState } from 'react';
import { CATALOG_PRODUCTS } from '../data/catalog';
import { GIFT_BUNDLES } from '../data/bundles';
import type {
  CartItem,
  GiftBundle,
  Locale,
  PackOption,
  Product,
  ProductCategory,
  SubscriptionCadence
} from '../types/commerce';
import { getDirection, loadLocaleDictionary, t, type Dictionary } from '../utils/i18n';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { ProductCard } from '../components/ProductCard';
import { BundleSection } from '../components/BundleSection';
import { CartDrawer } from '../components/CartDrawer';

export function App() {
  const [locale, setLocale] = useState<Locale>('fa');
  const [dict, setDict] = useState<Dictionary>({});
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = getDirection(locale);
    void loadLocaleDictionary(locale).then(setDict);
  }, [locale]);

  const filteredProducts = useMemo(() => {
    if (category === 'all') return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const handleAddProduct = ({
    product,
    pack,
    isSubscription,
    cadence,
    finalUnitPrice
  }: {
    product: Product;
    pack: PackOption;
    isSubscription: boolean;
    cadence?: SubscriptionCadence;
    finalUnitPrice: number;
  }) => {
    const key = `${product.id}-${pack.id}-${isSubscription ? cadence : 'once'}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === key);
      if (existing) {
        return prev.map((i) => (i.id === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          id: key,
          kind: 'product',
          productId: product.id,
          name: product.name,
          packLabel: pack.label,
          unitPriceToman: finalUnitPrice,
          quantity: 1,
          isSubscription,
          cadence
        }
      ];
    });
    setCartOpen(true);
  };

  const handleAddBundle = (bundle: GiftBundle, giftNote: string) => {
    const key = `${bundle.id}-${giftNote.trim()}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === key);
      if (existing) {
        return prev.map((i) => (i.id === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          id: key,
          kind: 'bundle',
          productId: bundle.id,
          name: bundle.name,
          unitPriceToman: bundle.priceToman,
          quantity: 1,
          giftNote: giftNote.trim() || undefined
        }
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemove = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const filters: { id: 'all' | ProductCategory; labelKey: string }[] = [
    { id: 'all', labelKey: 'filterAll' },
    { id: 'saffron', labelKey: 'filterSaffron' },
    { id: 'olive_oil', labelKey: 'filterOil' },
    { id: 'nuts', labelKey: 'filterNuts' },
    { id: 'dates', labelKey: 'filterDates' }
  ];

  return (
    <div>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">
              ✦
            </span>
            <span>{t(dict, 'brandName')}</span>
          </a>

          <nav className="header-nav" aria-label="Primary">
            <a href="#products">{t(dict, 'navProducts')}</a>
            <a href="#bundles">{t(dict, 'navBundles')}</a>
          </nav>

          <div className="header-actions">
            <LanguageSwitcher locale={locale} onChange={setLocale} />
            <button type="button" className="cart-btn" onClick={() => setCartOpen(true)}>
              <span>{t(dict, 'navCart')}</span>
              <span className="cart-badge tabular-nums">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="hero-card">
            <span className="hero-badge">{t(dict, 'heroBadge')}</span>
            <h1 className="hero-title">{t(dict, 'heroTitle')}</h1>
            <p className="hero-subtitle">{t(dict, 'heroSubtitle')}</p>
            <div className="hero-actions">
              <a href="#products" className="btn btn-primary">
                {t(dict, 'heroCta')}
              </a>
              <a href="#bundles" className="btn btn-outline-light">
                {t(dict, 'heroSecondary')}
              </a>
            </div>
          </div>
        </section>

        <section id="products" className="section">
          <div className="section-header">
            <h2 className="section-title">{t(dict, 'navProducts')}</h2>
            <p className="section-subtitle">{t(dict, 'brandTagline')}</p>
          </div>

          <div className="filter-bar" role="tablist">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={category === f.id}
                className={`filter-chip ${category === f.id ? 'active' : ''}`}
                onClick={() => setCategory(f.id)}
              >
                {t(dict, f.labelKey)}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                locale={locale}
                dict={dict}
                onAddToCart={handleAddProduct}
              />
            ))}
          </div>
        </section>

        <BundleSection
          bundles={GIFT_BUNDLES}
          locale={locale}
          dict={dict}
          onAddBundle={handleAddBundle}
        />
      </main>

      <footer className="site-footer">
        <div className="container">{t(dict, 'footerNote')}</div>
      </footer>

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        locale={locale}
        dict={dict}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
      />
    </div>
  );
}
