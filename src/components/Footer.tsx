import React from 'react';

interface Props {
  lang: 'fa' | 'en' | 'ar';
}

export const Footer: React.FC<Props> = ({ lang }) => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-col">
          <h4>{lang === 'fa' ? 'بخش‌های فروشگاه' : 'Shop Departments'}</h4>
          <a href="#catalog">{lang === 'fa' ? 'همه محصولات' : 'All Products'}</a>
          <a href="#bundles">{lang === 'fa' ? 'بسته‌های هدیه' : 'Gift Bundles'}</a>
          <a href="#compare">{lang === 'fa' ? 'مقایسه گریدها' : 'Compare Grades'}</a>
        </div>
        <div className="footer-col">
          <h4>{lang === 'fa' ? 'تجاری و صادرات' : 'Business & Trade'}</h4>
          <a href="#wholesale">{lang === 'fa' ? 'درخواست عمده RFQ' : 'Wholesale RFQ'}</a>
          <a href="#tracking">{lang === 'fa' ? 'پیگیری سفارش' : 'Track Order'}</a>
        </div>
        <div className="footer-col">
          <h4>{lang === 'fa' ? 'پشتیبانی و قوانین' : 'Help & Policies'}</h4>
          <a href="#faq">{lang === 'fa' ? 'سوالات متداول' : 'FAQ'}</a>
          <a href="#policies">{lang === 'fa' ? 'مرجوعی و حریم خصوصی' : 'Returns & Privacy'}</a>
        </div>
      </div>
      <div style={{ opacity: 0.75 }}>
        © 2026 {lang === 'fa' ? 'فروشگاه تخصصی محصولات اصیل' : 'Heritage Pantry Store'}.
      </div>
    </div>
  </footer>
);
