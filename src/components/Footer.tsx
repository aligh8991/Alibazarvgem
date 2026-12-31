import React from 'react';

interface Props {
  lang: 'fa' | 'en' | 'ar';
  onLangChange?: (lang: 'fa' | 'en' | 'ar') => void;
}

export const Footer: React.FC<Props> = ({ lang, onLangChange }) => {
  const scrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <a href="#top" className="footer-back-to-top" onClick={scrollTop}>
        {lang === 'fa' ? 'بازگشت به بالا' : lang === 'ar' ? 'العودة إلى الأعلى' : 'Back to top'}
      </a>

      <div className="container footer-main">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>{lang === 'fa' ? 'بخش‌های فروشگاه' : lang === 'ar' ? 'أقسام المتجر' : 'Shop Departments'}</h4>
            <a href="#catalog">{lang === 'fa' ? 'همه محصولات' : 'All Products'}</a>
            <a href="#bundles">{lang === 'fa' ? 'بسته‌های هدیه' : 'Gift Bundles'}</a>
            <a href="#compare">{lang === 'fa' ? 'مقایسه گریدها' : 'Compare Grades'}</a>
          </div>
          <div className="footer-col">
            <h4>{lang === 'fa' ? 'تجاری و صادرات' : lang === 'ar' ? 'الأعمال والتصدير' : 'Business & Trade'}</h4>
            <a href="#wholesale">{lang === 'fa' ? 'درخواست عمده RFQ' : 'Wholesale RFQ'}</a>
            <a href="#tracking">{lang === 'fa' ? 'پیگیری سفارش' : 'Track Order'}</a>
          </div>
          <div className="footer-col">
            <h4>{lang === 'fa' ? 'پشتیبانی و قوانین' : lang === 'ar' ? 'المساعدة والسياسات' : 'Help & Policies'}</h4>
            <a href="#faq">{lang === 'fa' ? 'سوالات متداول' : 'FAQ'}</a>
            <a href="#policies">{lang === 'fa' ? 'مرجوعی و حریم خصوصی' : 'Returns & Privacy'}</a>
          </div>
        </div>
      </div>

      <div className="footer-locale-band">
        <div className="container footer-locale-inner">
          <span className="footer-locale-label">
            {lang === 'fa' ? 'زبان و منطقه:' : lang === 'ar' ? 'اللغة والمنطقة:' : 'Language & Region:'}
          </span>
          <div className="footer-locale-actions">
            {(['fa', 'en', 'ar'] as const).map((code) => (
              <button
                key={code}
                type="button"
                className={`footer-locale-btn ${lang === code ? 'active' : ''}`}
                onClick={() => onLangChange?.(code)}
              >
                {code === 'fa' ? 'فارسی' : code === 'en' ? 'English' : 'العربية'}
              </button>
            ))}
          </div>
          <span className="footer-region-pill">
            {lang === 'fa' ? 'ایران و خلیج فارس · IRT / USD' : 'Cold-Chain Export · IRT / USD'}
          </span>
        </div>
      </div>

      <div className="footer-copyright">
        <div className="container">
          © 2026 {lang === 'fa' ? 'فروشگاه تخصصی محصولات اصیل' : 'Heritage Pantry Store'}.
        </div>
      </div>
    </footer>
  );
};
