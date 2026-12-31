import type { CartItem, Locale } from '../types/commerce';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';
import { formatPrice } from '../utils/currency';

interface Props {
  isOpen: boolean;
  items: CartItem[];
  locale: Locale;
  dict: Dictionary;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  locale,
  dict,
  onClose,
  onUpdateQty,
  onRemove
}: Props) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPriceToman * item.quantity, 0);

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <strong>{t(dict, 'cartTitle')}</strong>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <p className="section-subtitle">{t(dict, 'cartEmpty')}</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-top">
                  <div>
                    <strong>{item.name[locale]}</strong>
                    {item.packLabel && (
                      <div className="card-desc">{item.packLabel[locale]}</div>
                    )}
                    {item.isSubscription && (
                      <div className="card-desc">
                        {t(dict, 'subLabel')} • {item.cadence}
                      </div>
                    )}
                    {item.giftNote && <div className="card-desc">“{item.giftNote}”</div>}
                  </div>
                  <button
                    type="button"
                    className="lang-btn"
                    onClick={() => onRemove(item.id)}
                  >
                    {t(dict, 'remove')}
                  </button>
                </div>

                <div className="cart-item-controls">
                  <div>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onUpdateQty(item.id, -1)}
                    >
                      −
                    </button>{' '}
                    <span className="tabular-nums">{item.quantity}</span>{' '}
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onUpdateQty(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <strong className="tabular-nums">
                    {formatPrice(item.unitPriceToman * item.quantity, locale, t(dict, 'toman'))}
                  </strong>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="price-row">
            <span>{t(dict, 'subtotal')}</span>
            <strong className="price-main tabular-nums">
              {formatPrice(subtotal, locale, t(dict, 'toman'))}
            </strong>
          </div>
          <button type="button" className="btn btn-primary" disabled={items.length === 0}>
            {t(dict, 'checkoutBtn')}
          </button>
          <small className="card-desc">{t(dict, 'checkoutNote')}</small>
        </div>
      </div>
    </div>
  );
}
