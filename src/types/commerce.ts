export type Locale = 'fa' | 'en' | 'ar';
export type LocalizedText = Record<Locale, string>;
export type ProductCategory = 'saffron' | 'olive_oil' | 'nuts' | 'dates';
export type SubscriptionCadence = 'biweekly' | 'monthly' | 'quarterly';

export interface PackOption {
  id: string;
  label: LocalizedText;
  amount: number;
  unit: 'g' | 'ml' | 'kg' | 'L';
  priceToman: number;
  sku: string;
  badge?: 'best_value';
}

export interface Product {
  id: string;
  category: ProductCategory;
  name: LocalizedText;
  description: LocalizedText;
  grade: LocalizedText;
  storageNote: LocalizedText;
  origin: LocalizedText;
  shelfLife: LocalizedText;
  accentColor: string;
  icon: string;
  subscriptionDiscountPct: number;
  packs: [PackOption, PackOption, PackOption];
}

export interface GiftBundle {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  itemsSummary: LocalizedText;
  priceToman: number;
  compareAtToman: number;
  accentColor: string;
  icon: string;
}

export interface CartItem {
  id: string;
  kind: 'product' | 'bundle';
  productId: string;
  name: LocalizedText;
  packLabel?: LocalizedText;
  unitPriceToman: number;
  quantity: number;
  isSubscription?: boolean;
  cadence?: SubscriptionCadence;
  giftNote?: string;
}
