import type { Locale, PackOption } from '../types/commerce';
import type { Dictionary } from '../utils/i18n';
import { t } from '../utils/i18n';
import { formatNumber } from '../utils/currency';

interface Props {
  packs: [PackOption, PackOption, PackOption];
  selectedPackId: string;
  locale: Locale;
  dict: Dictionary;
  onSelect: (pack: PackOption) => void;
}

export function PackSelector({ packs, selectedPackId, locale, dict, onSelect }: Props) {
  return (
    <div>
      <div className="pack-label">{t(dict, 'selectPack')}</div>
      <div className="pack-pills" role="radiogroup">
        {packs.map((pack) => {
          const isActive = pack.id === selectedPackId;
          const unitCost = pack.priceToman / pack.amount;
          return (
            <button
              key={pack.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`pack-pill ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(pack)}
            >
              {pack.badge === 'best_value' && (
                <span className="pack-best-badge">{t(dict, 'bestValue')}</span>
              )}
              <span className="pack-pill-name">{pack.label[locale]}</span>
              <span className="pack-pill-unit tabular-nums">
                {formatNumber(unitCost, locale)} / {pack.unit}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
