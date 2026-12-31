import type { GiftBundle } from '../types/commerce';

export const GIFT_BUNDLES: GiftBundle[] = [
  {
    id: 'bundle-persian-classic',
    name: {
      fa: 'جعبه هدیه کلاسیک ایران',
      en: 'Persian Heritage Gift Box',
      ar: 'صندوق هدايا التراث الإيراني'
    },
    description: {
      fa: 'ترکیبی شیک برای مهمانی، هدیه سازمانی یا سوغات اصیل.',
      en: 'A ready-to-gift tasting box curated for hosts and corporate gifting.',
      ar: 'مجموعة أنيقة جاهزة للإهداء للمناسبات والهدايا الرسمية.'
    },
    itemsSummary: {
      fa: '۱ مثقال زعفران + ۵۰۰ گرم پسته اکبری + ۶۰۰ گرم خرما مضافتی',
      en: '4.6 g Saffron + 500 g Akbari Pistachios + 600 g Mazafati Dates',
      ar: '٤.٦ جم زعفران + ٥٠٠ جم فستق + ٦٠٠ جم تمور'
    },
    priceToman: 1190000,
    compareAtToman: 1295000,
    imageSrc: './images/bundle-classic.svg',
    accentColor: '#cfa365'
  },
  {
    id: 'bundle-kitchen-pantry',
    name: {
      fa: 'ست پنتری آشپزخانه',
      en: 'Chef’s Pantry Duo',
      ar: 'ثنائي المطبخ الفاخر'
    },
    description: {
      fa: 'روغن زیتون فرابکر و زعفران سوپرنگین برای پخت‌وپز روزمره و حرفه‌ای.',
      en: 'Everyday culinary essentials pairing cold-pressed olive oil with saffron.',
      ar: 'أساسيات الطهي اليومية من زيت الزيتون البكر والزعفران الفاخر.'
    },
    itemsSummary: {
      fa: '۱ لیتر روغن زیتون رودبار + ۲ مثقال زعفران قائنات',
      en: '1 L Rudbar Olive Oil + 9.2 g Qaenat Saffron',
      ar: '١ لتر زيت زيتون + ٩.٢ جم زعفران'
    },
    priceToman: 1750000,
    compareAtToman: 1900000,
    imageSrc: './images/bundle-kitchen.svg',
    accentColor: '#7a2e3a'
  }
];
