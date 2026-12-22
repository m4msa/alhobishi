import React from 'react';
import { Check } from 'lucide-react';
import { formatAddonPrice } from '../utils/catalogUtils';

/**
 * Renders unlimited product add-on checkbox cards ({ id, name, price })
 * styled to match the store's active theme CSS variables.
 */
export default function ProductAddonsSelector({
  addons = [],
  selectedAddons = [],
  onToggleAddon,
  compact = false,
  title = 'اختيار'
}) {
  if (!Array.isArray(addons) || addons.length === 0) return null;

  const selectedIds = new Set(
    (Array.isArray(selectedAddons) ? selectedAddons : []).map((a) => String(a.id || a.name))
  );

  const isNoneOption = (addon) => {
    const clean = String(addon?.name || '').trim();
    return (Number(addon?.price) || 0) === 0 && (clean === 'بدون' || clean.startsWith('بدون '));
  };

  const handleClick = (addon) => {
    if (typeof onToggleAddon !== 'function') return;
    const addonKey = String(addon.id || addon.name);
    const alreadySelected = selectedIds.has(addonKey);

    if (alreadySelected) {
      onToggleAddon(
        selectedAddons.filter((a) => String(a.id || a.name) !== addonKey)
      );
      return;
    }

    if (isNoneOption(addon)) {
      // Selecting "بدون" clears paid add-ons and selects only "بدون"
      onToggleAddon([addon]);
      return;
    }

    // Selecting a paid/regular add-on clears any "بدون" option
    const withoutNone = (Array.isArray(selectedAddons) ? selectedAddons : []).filter(
      (a) => !isNoneOption(a)
    );
    onToggleAddon([...withoutNone, addon]);
  };

  return (
    <div className="pinner-addons-section space-y-2.5 pt-1">
      <div className="flex items-center justify-between">
        <span className="pinner-addons-title text-xs sm:text-sm font-extrabold">
          {title}
        </span>
        {selectedAddons.some((a) => (Number(a?.price) || 0) > 0) && (
          <span className="pinner-addons-summary text-[11px] font-bold px-2.5 py-0.5 rounded-full">
            + {formatAddonPrice(selectedAddons.reduce((s, a) => s + (Number(a?.price) || 0), 0))} ر.ي
          </span>
        )}
      </div>

      <div className={compact ? 'space-y-2' : 'space-y-2.5'}>
        {addons.map((addon) => {
          const addonKey = String(addon.id || addon.name);
          const isSelected = selectedIds.has(addonKey);
          const hasPrice = (Number(addon.price) || 0) > 0;

          return (
            <button
              key={addonKey}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              onClick={() => handleClick(addon)}
              className={`pinner-addon-card w-full text-right rounded-2xl border transition-all duration-200 flex items-center gap-3 cursor-pointer select-none active:scale-[0.99] ${
                compact ? 'px-3.5 py-2.5' : 'px-4 py-3.5'
              } ${isSelected ? 'is-selected shadow-xs' : 'hover:shadow-2xs'}`}
            >
              {/* Theme-aware Checkbox Square */}
              <span
                className={`pinner-addon-checkbox shrink-0 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
                  compact ? 'w-4 h-4' : 'w-5 h-5'
                } ${isSelected ? 'is-checked' : ''}`}
              >
                {isSelected && <Check className={compact ? 'w-3 h-3 stroke-[3]' : 'w-3.5 h-3.5 stroke-[3]'} />}
              </span>

              {/* Option Name + Optional Theme-Colored Price Delta */}
              <span className={`pinner-addon-label flex-1 leading-snug ${compact ? 'text-xs' : 'text-sm'} font-bold`}>
                <span>{addon.name}</span>
                {hasPrice && (
                  <span className="pinner-addon-price mr-1.5 font-extrabold inline-block" dir="rtl">
                    ( + {formatAddonPrice(addon.price)} ر.ي )
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
