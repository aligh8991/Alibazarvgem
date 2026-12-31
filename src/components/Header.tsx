import React, { useState } from 'react';

interface HeaderProps {
  lang: 'fa' | 'en' | 'ar';
  onLangChange: (lang: 'fa' | 'en' | 'ar') => void;
  cartCount: number;
  onOpenCart: () => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

const NAV_ITEMS = [
  { href: '#catalog', label: { fa: 'همه محصولات', en: 'All Products', ar: 'كل المنتجات' } },
  { href: '#bundles', label: { fa: 'بسته‌های هدیه', en: 'Gift Bundles', ar: 'باقات الهدايا' } },
  { href: '#compare', label: { fa: 'مقایسه گریدها', en: 'Compare Grades', ar: 'مقارنة الدرجات' } },
  { href: '#wholesale', label: { fa: 'عمده و B2B', en: 'Wholesale RFQ', ar: 'الجملة وB2B' } },
  { href: '#tracking', label: { fa: 'پیگیری سفارش', en: 'Track Order', ar: 'تتبع الطلب' } },
  { href: '#faq', label: { fa: 'سوالات و ضمانت', en: 'FAQ & Guarantee', ar: 'الأسئلة والضمان' } },
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLangChange,
  cartCount,
  onOpenCart,
  searchQuery = '',
  onSearchChange,
}) => {
  const [dept, setDept] = useState('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#tracking" className="header-deliver">
          <span className="header-deliver-label">
            {lang === 'fa' ? 'ارسال به' : lang === 'ar' ? 'التوصيل إلى' : 'Deliver to'}
          </span>
          <span className="header-deliver-value">
            {lang === 'fa' ? 'ایران و خلیج فارس' : lang === 'ar' ? 'إيران والخليج' : 'Global Cold-Chain'}
          </span>
        </a>

        <form className="header-search" onSubmit={handleSubmit} role="search">
          <select value={dept} onChange={(e) => setDept(e.target.value)} aria-label="Department">
            <option value="all">{lang === 'fa' ? 'همه بخش‌ها' : lang === 'ar' ? 'الكل' : 'All'}</option>
            <option value="saffron">{lang === 'fa' ? 'زعفران' : 'Saffron'}</option>
            <option value="oil">{lang === 'fa' ? 'روغن زیتون' : 'Olive Oil'}</option>
            <option value="nuts">{lang === 'fa' ? 'پسته' : 'Pistachios'}</option>
            <option value="dates">{lang === 'fa' ? 'خرما' : 'Dates'}</option>
          </select>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={
              lang === 'fa'
                ? 'جستجو در زعفران قائنات، پسته اکبری، خرما...'
                : lang === 'ar'
                ? 'ابحث عن زعفران، فستق، تمور...'
                : 'Search Qaenat saffron, Akbari pistachios, dates...'
            }
          />
          <button type="submit">
            {lang === 'fa' ? 'جستجو' : lang === 'ar' ? 'بحث' : 'Search'}
          </button>
        </form>

        <div className="header-actions">
          <a href="#wholesale" className="header-account-link">
            <span className="header-deliver-label">
              {lang === 'fa' ? 'حساب تجاری' : lang === 'ar' ? 'حساب الأعمال' : 'Orders & B2B'}
            </span>
            <span className="header-deliver-value">
              {lang === 'fa' ? 'درخواست RFQ' : lang === 'ar' ? 'طلب عرض' : 'RFQ Desk'}
            </span>
          </a>

          <div className="lang-switcher" role="group" aria-label="Language">
            {(['fa', 'en', 'ar'] as const).map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-btn ${lang === code ? 'active' : ''}`}
                onClick={() => onLangChange(code)}
              >
                {code === 'fa' ? 'فا' : code === 'en' ? 'EN' : 'عر'}
              </button>
            ))}
          </div>

          <button type="button" className="cart-btn" onClick={onOpenCart}>
            <span>{lang === 'fa' ? 'سبد خرید' : lang === 'ar' ? 'السلة' : 'Cart'}</span>
            <span className="cart-badge tabular-nums">{cartCount}</span>
          </button>
        </div>
      </div>

      <nav className="mobile-subnav" aria-label="Store sections">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label[lang]}
          </a>
        ))}
      </nav>
    </header>
  );
};
