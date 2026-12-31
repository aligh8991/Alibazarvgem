import React, { useState } from 'react';

interface Props {
  lang: 'fa' | 'en' | 'ar';
}

export const StorefrontPagesSection: React.FC<Props> = ({ lang }) => {
  const [trackingId, setTrackingId] = useState('ORD-2026-8419');
  const [trackingStatus, setTrackingStatus] = useState<string | null>(null);
  const [rfqSent, setRfqSent] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackingStatus(
      lang === 'fa'
        ? `سفارش ${trackingId}: تایید آزمایشگاهی انجام شد · آماده ارسال با بسته‌بندی محافظ.`
        : lang === 'ar'
        ? `الطلب ${trackingId}: تم الفحص المخبري · جاهز للشحن.`
        : `Order ${trackingId}: Lab batch verified · Packed for cold-chain dispatch.`
    );
  };

  return (
    <>
      {/* 1. Amazon-style Grade & Spec Comparison Table */}
      <section id="compare" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              {lang === 'fa' ? 'مقایسه گریدها و اصالت محصول' : lang === 'ar' ? 'مقارنة الدرجات والجودة' : 'Compare Grades & Harvest Specs'}
            </h2>
            <p className="section-subtitle">
              {lang === 'fa' ? 'تصمیم‌گیری سریع پیش از خرید بر اساس منطقه، خلوص و ماندگاری' : 'Side-by-side provenance, lab grade, and shelf life before you buy'}
            </p>
          </div>
          <div className="surface-panel" style={{ overflowX: 'auto' }}>
            <table className="spec-table">
              <thead>
                <tr>
                  <th>{lang === 'fa' ? 'محصول' : 'Product'}</th>
                  <th>{lang === 'fa' ? 'منطقه' : 'Origin'}</th>
                  <th>{lang === 'fa' ? 'گرید' : 'Grade'}</th>
                  <th>{lang === 'fa' ? 'ماندگاری' : 'Shelf Life'}</th>
                  <th>{lang === 'fa' ? 'بهترین مصرف' : 'Best For'}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Super Negin Saffron</strong></td>
                  <td>Qaenat</td>
                  <td>ISO-3632 Cat. I</td>
                  <td>24 months</td>
                  <td>Fine dining & gifting</td>
                </tr>
                <tr>
                  <td><strong>Cold-Pressed Olive Oil</strong></td>
                  <td>Rudbar</td>
                  <td>Extra Virgin (&lt;0.5%)</td>
                  <td>18 months</td>
                  <td>Finishing & dressings</td>
                </tr>
                <tr>
                  <td><strong>Akbari Pistachios</strong></td>
                  <td>Kerman</td>
                  <td>Jumbo Roasted</td>
                  <td>12 months</td>
                  <td>Hosting & pantry</td>
                </tr>
                <tr>
                  <td><strong>Mazafati Dates</strong></td>
                  <td>Bam</td>
                  <td>Export Fresh</td>
                  <td>9 months (chilled)</td>
                  <td>Daily nutrition</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. Alibaba-style Wholesale / B2B RFQ Page */}
      <section id="wholesale" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              {lang === 'fa' ? 'خرید عمده و درخواست RFQ سازمانی' : lang === 'ar' ? 'طلبات الجملة وRFQ' : 'Wholesale & B2B RFQ Desk'}
            </h2>
            <p className="section-subtitle">
              {lang === 'fa' ? 'قیمت‌گذاری پلکانی برای رستوران‌ها، هتل‌ها و صادرات' : 'Tiered MOQ pricing for hospitality buyers, distributors, and export'}
            </p>
          </div>
          <div className="surface-panel">
            {rfqSent ? (
              <p style={{ margin: 0, color: 'var(--accent-sage)', fontWeight: 700 }}>
                {lang === 'fa' ? 'درخواست RFQ شما ثبت شد. تیم فروش ظرف ۲۴ ساعت پاسخ می‌دهد.' : 'RFQ received. Our trade desk responds within 24 hours.'}
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRfqSent(true);
                }}
                style={{ display: 'grid', gap: 12 }}
              >
                <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                  <input className="field-input" required placeholder={lang === 'fa' ? 'نام شرکت یا فروشگاه' : 'Company / Store Name'} />
                  <input className="field-input" required type="email" placeholder={lang === 'fa' ? 'ایمیل یا شماره تماس' : 'Work Email or Phone'} />
                  <select className="sort-select" defaultValue="5-25kg">
                    <option value="5-25kg">MOQ 5–25 kg (Tier 1)</option>
                    <option value="25-100kg">MOQ 25–100 kg (Tier 2)</option>
                    <option value="100kg+">100+ kg Export Pallet</option>
                  </select>
                </div>
                <textarea className="field-textarea" rows={3} placeholder={lang === 'fa' ? 'محصولات، بسته‌بندی و مقصد ارسال را بنویسید' : 'Specify SKUs, packaging specs, and destination port'} />
                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  {lang === 'fa' ? 'ارسال درخواست قیمت عمده' : 'Submit RFQ'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. Order Tracking & Dispatch Guarantee */}
      <section id="tracking" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              {lang === 'fa' ? 'پیگیری سفارش و تضمین اصالت' : lang === 'ar' ? 'تتبع الطلب والضمان' : 'Order Tracking & Quality Guarantee'}
            </h2>
            <p className="section-subtitle">
              {lang === 'fa' ? 'وضعیت لحظه‌ای ارسال و امکان تعویض در صورت مغایرت' : 'Live batch status, cold-chain SLA, and 14-day authenticity guarantee'}
            </p>
          </div>
          <div className="surface-panel">
            <form onSubmit={handleTrack} style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <input
                className="field-input"
                style={{ flex: '1 1 240px' }}
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="ORD-2026-8419"
              />
              <button type="submit" className="btn btn-outline-slate">
                {lang === 'fa' ? 'استعلام وضعیت' : 'Track Order'}
              </button>
            </form>
            {trackingStatus && (
              <p style={{ marginTop: 12, marginBottom: 0, color: 'var(--accent-sage)', fontWeight: 700 }}>
                {trackingStatus}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 4. FAQ, Returns & Legal Policies */}
      <section id="faq" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              {lang === 'fa' ? 'سوالات متداول، مرجوعی و قوانین' : 'FAQ, Returns & Policies'}
            </h2>
          </div>
          <div className="faq-list">
            <details className="faq-item" open>
              <summary>{lang === 'fa' ? 'چگونه از اصالت زعفران و روغن زیتون مطمئن شوم؟' : 'How is authenticity verified?'}</summary>
              <p>{lang === 'fa' ? 'هر بچ همراه با کد برداشت و استاندارد کیفی ارسال می‌شود.' : 'Every batch is harvest-coded and sealed at source with ISO/origin specs.'}</p>
            </details>
            <details className="faq-item">
              <summary>{lang === 'fa' ? 'شرایط مرجوعی و تعویض چیست؟' : 'What is the return & replacement policy?'}</summary>
              <p>{lang === 'fa' ? 'تا ۱۴ روز پس از تحویل، در صورت آسیب‌دیدگی بسته‌بندی یا مغایرت، تعویض رایگان انجام می‌شود.' : 'Unused, sealed items qualify for replacement within 14 days of delivery.'}</p>
            </details>
            <details className="faq-item" id="policies">
              <summary>{lang === 'fa' ? 'حریم خصوصی و شرایط استفاده' : 'Privacy & Terms of Sale'}</summary>
              <p>{lang === 'fa' ? 'اطلاعات تماس صرفا برای هماهنگی ارسال و صدور فاکتور استفاده می‌شود.' : 'Contact details are used solely for order fulfillment, invoicing, and RFQ quotes.'}</p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
};
