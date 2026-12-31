import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import type {
  CartItem,
  GiftBundle,
  Locale,
  PackOption,
  Product,
  SubscriptionCadence
} from '../types/commerce';
import { getDirection, loadLocaleDictionary, t, type Dictionary } from '../utils/i18n';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { CartDrawer } from '../components/CartDrawer';
import { HomePage } from '../pages/HomePage';
import { CatalogPage } from '../pages/CatalogPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { BundlesPage } from '../pages/BundlesPage';
import { SubscriptionsPage } from '../pages/SubscriptionsPage';
import { WholesalePage } from '../pages/WholesalePage';
import { AboutPage, PoliciesPage } from '../pages/InfoPages';

export function App() {
  const [locale, setLocale] = useState<Locale>('fa');
  const [dict, setDict] = useState<Dictionary>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = getDirection(locale);
    void loadLocaleDictionary(locale).then(setDict);
  }, [locale]);

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);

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

  const navItems = [
    { to: '/', labelKey: 'navHome' },
    { to: '/catalog', labelKey: 'navCatalog' },
    { to: '/bundles', labelKey: 'navBundles' },
    { to: '/subscriptions', labelKey: 'navSubscriptions' },
    { to: '/wholesale', labelKey: 'navWholesale' }
  ];

  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="container header-inner">
          <NavLink to="/" className="brand">
            <span className="brand-mark">✦</span>
            <span>{t(dict, 'brandName')}</span>
          </NavLink>

          <nav className="header-nav" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {t(dict, item.labelKey)}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <LanguageSwitcher locale={locale} onChange={setLocale} />
            <button type="button" className="cart-btn" onClick={() => setCartOpen(true)}>
              <span>{t(dict, 'navCart')}</span>
              <span className="cart-badge tabular-nums">{cartCount}</span>
            </button>
          </div>
        </div>

        <nav className="mobile-subnav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {t(dict, item.labelKey)}
            </NavLink>
          ))}
        </nav>
      </header>

      <Routes>
        <Route
          path="/"
          element={<HomePage locale={locale} dict={dict} onAddProduct={handleAddProduct} />}
        />
        <Route
          path="/catalog"
          element={<CatalogPage locale={locale} dict={dict} onAddProduct={handleAddProduct} />}
        />
        <Route
          path="/products/:id"
          element={
            <ProductDetailPage locale={locale} dict={dict} onAddToCart={handleAddProduct} />
          }
        />
        <Route
          path="/bundles"
          element={<BundlesPage locale={locale} dict={dict} onAddBundle={handleAddBundle} />}
        />
        <Route path="/subscriptions" element={<SubscriptionsPage locale={locale} dict={dict} />} />
        <Route path="/wholesale" element={<WholesalePage dict={dict} />} />
        <Route path="/about" element={<AboutPage dict={dict} />} />
        <Route path="/policies" element={<PoliciesPage dict={dict} />} />
        <Route
          path="*"
          element={<HomePage locale={locale} dict={dict} onAddProduct={handleAddProduct} />}
        />
      </Routes>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-links">
            <NavLink to="/catalog">{t(dict, 'navCatalog')}</NavLink>
            <NavLink to="/bundles">{t(dict, 'navBundles')}</NavLink>
            <NavLink to="/subscriptions">{t(dict, 'navSubscriptions')}</NavLink>
            <NavLink to="/wholesale">{t(dict, 'navWholesale')}</NavLink>
            <NavLink to="/about">{t(dict, 'navAbout')}</NavLink>
            <NavLink to="/policies">{t(dict, 'navPolicies')}</NavLink>
          </div>
          <div>{t(dict, 'footerNote')}</div>
        </div>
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
    </BrowserRouter>
  );
}
