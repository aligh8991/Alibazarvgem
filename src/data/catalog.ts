import type { Product } from '../types/commerce';

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'prod-saffron-negin',
    category: 'saffron',
    name: {
      fa: 'زعفران سوپرنگین قائنات',
      en: 'Qaenat Super Negin Saffron',
      ar: 'زعفران سوبر نقين قائنات'
    },
    description: {
      fa: 'رشته‌های درشت و تمام‌قرمز برداشت امسالی با عطر و قدرت رنگ‌دهی بالا.',
      en: 'Single-origin crimson saffron threads with high crocin aroma and deep color yield.',
      ar: 'خيوط زعفران حمراء فاخرة من حصاد العام برائحة قوية ولون غني.'
    },
    grade: {
      fa: 'ISO 3632 گرید ۱ • سوپرنگین',
      en: 'ISO 3632 Grade I • Super Negin',
      ar: 'أيزو ٣٦٣٢ درجة ١ • سوبر نقين'
    },
    storageNote: {
      fa: 'دور از نور مستقیم و رطوبت، در قوطی دربسته نگهداری شود.',
      en: 'Store in an airtight container away from direct sunlight and humidity.',
      ar: 'يُحفظ في عبوة محكمة بعيداً عن الضوء المباشر والرطوبة.'
    },
    origin: {
      fa: 'قائنات، خراسان جنوبی',
      en: 'Qaenat, South Khorasan',
      ar: 'قائنات، خراسان الجنوبية'
    },
    shelfLife: {
      fa: '۲۴ ماه',
      en: '24 months',
      ar: '٢٤ شهراً'
    },
    accentColor: '#c26d1f',
    icon: '🌺',
    subscriptionDiscountPct: 10,
    packs: [
      {
        id: 'saf-1g',
        label: { fa: '۱ مثقال (۴.۶ گرم)', en: '4.6 g Jar', ar: '٤.٦ جم' },
        amount: 4.6,
        unit: 'g',
        priceToman: 590000,
        sku: 'SAF-NEG-4.6G'
      },
      {
        id: 'saf-2m',
        label: { fa: '۲ مثقال (۹.۲ گرم)', en: '9.2 g Tin', ar: '٩.٢ جم' },
        amount: 9.2,
        unit: 'g',
        priceToman: 1120000,
        sku: 'SAF-NEG-9.2G',
        badge: 'best_value'
      },
      {
        id: 'saf-5m',
        label: { fa: '۵ مثقال (۲۳ گرم)', en: '23 g Reserve Box', ar: '٢٣ جم' },
        amount: 23,
        unit: 'g',
        priceToman: 2680000,
        sku: 'SAF-NEG-23G'
      }
    ]
  },
  {
    id: 'prod-olive-oil-rudbar',
    category: 'olive_oil',
    name: {
      fa: 'روغن زیتون فرابکر رودبار',
      en: 'Rudbar Extra Virgin Olive Oil',
      ar: 'زيت زيتون بكر ممتاز رودبار'
    },
    description: {
      fa: 'پرس سرد با اسیدیته پایین، طعم متعادل و بسته‌بندی تیره ضدنور.',
      en: 'Cold-pressed early harvest olive oil bottled in UV-protective glass.',
      ar: 'معصور على البارد بحموضة منخفضة وعبوة داكنة حامية من الضوء.'
    },
    grade: {
      fa: 'فرابکر • اسیدیته کمتر از ۰.۵٪',
      en: 'Extra Virgin • Acidity < 0.5%',
      ar: 'بكر ممتاز • حموضة أقل من ٠.٥٪'
    },
    storageNote: {
      fa: 'در دمای خنک و تاریک (۱۴ تا ۲۰ درجه سانتی‌گراد) نگهداری شود.',
      en: 'Keep in a cool, dark pantry (14–20°C) with cap tightly sealed.',
      ar: 'يُحفظ في مكان بارد ومظلم (١٤–٢٠ درجة مئوية).'
    },
    origin: {
      fa: 'رودبار، گیلان',
      en: 'Rudbar, Gilan',
      ar: 'رودبار، جيلان'
    },
    shelfLife: {
      fa: '۱۸ ماه',
      en: '18 months',
      ar: '١٨ شهراً'
    },
    accentColor: '#4e6b48',
    icon: '🫒',
    subscriptionDiscountPct: 8,
    packs: [
      {
        id: 'oil-500',
        label: { fa: '۵۰۰ میلی‌لیتر', en: '500 ml Bottle', ar: '٥٠٠ مل' },
        amount: 500,
        unit: 'ml',
        priceToman: 420000,
        sku: 'OIL-RUD-500ML'
      },
      {
        id: 'oil-1l',
        label: { fa: '۱ لیتر', en: '1 L Bottle', ar: '١ لتر' },
        amount: 1000,
        unit: 'ml',
        priceToman: 780000,
        sku: 'OIL-RUD-1L',
        badge: 'best_value'
      },
      {
        id: 'oil-3l',
        label: { fa: '۳ لیتر (خانوادگی)', en: '3 L Family Tin', ar: '٣ لتر' },
        amount: 3000,
        unit: 'ml',
        priceToman: 2150000,
        sku: 'OIL-RUD-3L'
      }
    ]
  },
  {
    id: 'prod-pistachio-rafsanjan',
    category: 'nuts',
    name: {
      fa: 'پسته اکبری برشته رفسنجان',
      en: 'Rafsanjan Akbari Pistachios',
      ar: 'فستق أكبري محمص رفسنجان'
    },
    description: {
      fa: 'پسته درشت و خندان برشته‌شده با نمک دریا، ترد و تازه.',
      en: 'Long-kernel Akbari pistachios lightly roasted with sea salt for crisp crunch.',
      ar: 'فستق أكبري فاخر محمص بملح البحر الخفيف بقرمشة طازجة.'
    },
    grade: {
      fa: 'اکبری ممتاز • انس ۲۲/۲۴',
      en: 'Prime Akbari • 22/24 oz Count',
      ar: 'أكبري ممتاز • فرز ٢٢/٢٤'
    },
    storageNote: {
      fa: 'بسته‌بندی وکیوم؛ پس از باز شدن در جای خشک یا یخچال نگهداری شود.',
      en: 'Vacuum-sealed; refrigerate after opening to preserve crunch.',
      ar: 'مغلّف بالتفريغ؛ يُفضل تبريده بعد الفتح للحفاظ على القرمشة.'
    },
    origin: {
      fa: 'رفسنجان، کرمان',
      en: 'Rafsanjan, Kerman',
      ar: 'رفسنجان، كرمان'
    },
    shelfLife: {
      fa: '۱۲ ماه',
      en: '12 months',
      ar: '١٢ شهراً'
    },
    accentColor: '#6d7f52',
    icon: '🌰',
    subscriptionDiscountPct: 12,
    packs: [
      {
        id: 'pis-250',
        label: { fa: '۲۵۰ گرم', en: '250 g Pouch', ar: '٢٥٠ جم' },
        amount: 250,
        unit: 'g',
        priceToman: 295000,
        sku: 'PIS-AKB-250G'
      },
      {
        id: 'pis-500',
        label: { fa: '۵۰۰ گرم', en: '500 g Pouch', ar: '٥٠٠ جم' },
        amount: 500,
        unit: 'g',
        priceToman: 560000,
        sku: 'PIS-AKB-500G',
        badge: 'best_value'
      },
      {
        id: 'pis-1kg',
        label: { fa: '۱ کیلوگرم', en: '1 kg Value Pack', ar: '١ كجم' },
        amount: 1000,
        unit: 'g',
        priceToman: 1040000,
        sku: 'PIS-AKB-1KG'
      }
    ]
  },
  {
    id: 'prod-dates-mazafati',
    category: 'dates',
    name: {
      fa: 'خرما مضافتی دست‌چین بم',
      en: 'Bam Mazafati Dates',
      ar: 'تمور مضافتي فاخرة بم'
    },
    description: {
      fa: 'نرم، گوشتی و شیرینی طبیعی بدون شیره افزوده، بسته‌بندی بهداشتی.',
      en: 'Soft, naturally sweet dark dates hand-sorted with no added syrup.',
      ar: 'تمور طرية وغنية بحلاوة طبيعية دون إضافة سكر أو شراب.'
    },
    grade: {
      fa: 'صادراتی بم • رطوبت کنترل‌شده',
      en: 'Export Bam • Controlled Moisture',
      ar: 'تصدير بم • رطوبة مضبوطة'
    },
    storageNote: {
      fa: 'در یخچال (۰ تا ۵ درجه سانتی‌گراد) برای ماندگاری حداکثری.',
      en: 'Keep refrigerated (0–5°C) for peak texture and shelf life.',
      ar: 'يُحفظ في الثلاجة (٠–٥ درجات مئوية) لأفضل قوام.'
    },
    origin: {
      fa: 'بم، کرمان',
      en: 'Bam, Kerman',
      ar: 'بم، كرمان'
    },
    shelfLife: {
      fa: '۱۸ ماه (یخچالی)',
      en: '18 months (chilled)',
      ar: '١٨ شهراً (مبرد)'
    },
    accentColor: '#8d4c36',
    icon: '🌴',
    subscriptionDiscountPct: 10,
    packs: [
      {
        id: 'dat-600',
        label: { fa: '۶۰۰ گرم', en: '600 g Box', ar: '٦٠٠ جم' },
        amount: 600,
        unit: 'g',
        priceToman: 145000,
        sku: 'DAT-MAZ-600G'
      },
      {
        id: 'dat-1200',
        label: { fa: '۱.۲ کیلوگرم', en: '1.2 kg Twin Box', ar: '١.٢ كجم' },
        amount: 1200,
        unit: 'g',
        priceToman: 270000,
        sku: 'DAT-MAZ-1.2KG',
        badge: 'best_value'
      },
      {
        id: 'dat-2500',
        label: { fa: '۲.۵ کیلوگرم', en: '2.5 kg Family Crate', ar: '٢.٥ كجم' },
        amount: 2500,
        unit: 'g',
        priceToman: 520000,
        sku: 'DAT-MAZ-2.5KG'
      }
    ]
  }
];
