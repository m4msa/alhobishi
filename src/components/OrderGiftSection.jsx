import React from 'react';
import { Gift, Heart, User, Phone, MessageSquareHeart, Check, Sparkles } from 'lucide-react';

const QUICK_ORDER_GIFT_MESSAGES = [
  'هدية أنيقة من الحبيشي لماركات الأحذية، أتمنى أن تنال إعجابكم 🤍',
  'بارك الله لكم في الموهوب، وشكرتم الواهب، وبلغ أشده، ورُزقتم برّه ✨',
  'هدية من القلب لأجمل ملاك صغير، نتمنى لكم دوام الفرح والسرور 🎀',
  'أجمل التهاني بقدوم مولودكم الجديد، حفظه الله ورعاه 💐'
];

export const EMPTY_ORDER_GIFT = {
  enabled: false,
  recipientName: '',
  recipientPhone: '',
  senderName: '',
  hideSender: false,
  message: ''
};

/**
 * Reusable, theme-aware collapsible gift box for CartView & CheckoutModal.
 * Lets the customer send all items in the cart together as one unified gift.
 */
export default function OrderGiftSection({
  orderGift = EMPTY_ORDER_GIFT,
  onChange,
  itemsCount = 1,
  error = '',
  compact = false
}) {
  const safeGift = { ...EMPTY_ORDER_GIFT, ...(orderGift || {}) };

  const updateField = (field, value) => {
    if (typeof onChange !== 'function') return;
    onChange({
      ...safeGift,
      [field]: value
    });
  };

  return (
    <div
      className={`pinner-gift-card pinner-gift-card-inline border transition-all ${
        compact ? 'rounded-2xl p-3.5 space-y-3' : 'rounded-3xl p-4 sm:p-5 space-y-3.5 shadow-xs'
      }`}
    >
      {/* Toggle Header */}
      <label className="flex items-center justify-between gap-3 cursor-pointer select-none">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="pinner-gift-icon-box w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
            <Gift className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
          </div>
          <div className="min-w-0">
            <span className="pinner-gift-title text-xs sm:text-sm font-black block leading-snug">
              أهدِ من تحب (إرسال الطلب كهدية)
            </span>
            <span className="pinner-gift-subtitle text-[10.5px] sm:text-xs font-medium block leading-snug">
              {itemsCount > 1
                ? `تغليف جميع الأصناف (${itemsCount} أصناف) كهدية واحدة مع بطاقة إهداء`
                : 'أرسل هذا الطلب كهدية مغلفة مع بطاقة إهداء أنيقة'}
            </span>
          </div>
        </div>

        {/* Theme-colored Toggle Switch */}
        <div className="relative shrink-0">
          <input
            type="checkbox"
            checked={Boolean(safeGift.enabled)}
            onChange={(e) => updateField('enabled', e.target.checked)}
            className="sr-only"
          />
          <div
            className="w-11 h-6 rounded-full transition-colors duration-200 flex items-center px-0.5"
            style={{
              backgroundColor: safeGift.enabled
                ? 'var(--pinner-price, var(--store-accent, #B45309))'
                : '#CBD5E1'
            }}
          >
            <span
              className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform duration-200 ${
                safeGift.enabled ? '-translate-x-5' : 'translate-x-0'
              }`}
            />
          </div>
        </div>
      </label>

      {/* Expanded Gift Form */}
      {safeGift.enabled && (
        <div className="pt-2.5 border-t border-black/5 space-y-3 animate-fadeIn">
          <div className="pinner-gift-banner px-3 py-2 rounded-xl border flex items-center gap-2 text-[11px] font-bold">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>سيتم تجهيز وتغليف جميع أصناف السلة معاً في طلب هدية واحد أنيق 🎁</span>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-bold px-3 py-2 rounded-xl">
              {error}
            </div>
          )}

          {/* Recipient Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="text-[11px] font-extrabold pinner-gift-title flex items-center gap-1">
                <User className="w-3 h-3 pinner-gift-accent" />
                <span>اسم المُهدى إليه *</span>
              </label>
              <input
                type="text"
                maxLength={80}
                value={safeGift.recipientName}
                onChange={(e) => updateField('recipientName', e.target.value)}
                placeholder="مثال: أم سارة / محمد"
                className="pinner-gift-input w-full rounded-xl px-3 py-2 text-xs font-bold border outline-none transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-extrabold pinner-gift-title flex items-center gap-1">
                <Phone className="w-3 h-3 pinner-gift-accent" />
                <span>جوال المُهدى إليه (اختياري)</span>
              </label>
              <input
                type="tel"
                maxLength={25}
                dir="ltr"
                value={safeGift.recipientPhone}
                onChange={(e) => updateField('recipientPhone', e.target.value)}
                placeholder="05XXXXXXXX"
                className="pinner-gift-input w-full rounded-xl px-3 py-2 text-xs font-bold border outline-none text-right transition-all"
              />
            </div>
          </div>

          {/* Sender Name + Anonymous Option */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-[11px] font-extrabold pinner-gift-title flex items-center gap-1">
                <Heart className="w-3 h-3 pinner-gift-accent" />
                <span>اسم المُرسِل (اختياري)</span>
              </label>
              <label className="inline-flex items-center gap-1.5 text-[10.5px] font-bold pinner-gift-subtitle cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={Boolean(safeGift.hideSender)}
                  onChange={(e) => updateField('hideSender', e.target.checked)}
                  className="w-3.5 h-3.5 rounded cursor-pointer"
                  style={{ accentColor: 'var(--pinner-price, var(--store-accent, #B45309))' }}
                />
                <span>هدية مفاجئة (بدون ذكر اسم المُرسِل)</span>
              </label>
            </div>
            {!safeGift.hideSender && (
              <input
                type="text"
                maxLength={80}
                value={safeGift.senderName}
                onChange={(e) => updateField('senderName', e.target.value)}
                placeholder="اسمك ليظهر على بطاقة الإهداء"
                className="pinner-gift-input w-full rounded-xl px-3 py-2 text-xs font-bold border outline-none transition-all"
              />
            )}
          </div>

          {/* Gift Card Message + Ready Templates */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold pinner-gift-title flex items-center gap-1">
              <MessageSquareHeart className="w-3 h-3 pinner-gift-accent" />
              <span>رسالة بطاقة الإهداء (اختياري)</span>
            </label>
            <textarea
              rows={2}
              maxLength={280}
              value={safeGift.message}
              onChange={(e) => updateField('message', e.target.value)}
              placeholder="اكتب عبارة الإهداء التي ستُرفق مع الطلب..."
              className="pinner-gift-input w-full rounded-xl px-3 py-2 text-xs font-medium border outline-none resize-none transition-all"
            />
            <div className="flex flex-wrap gap-1.5">
              {QUICK_ORDER_GIFT_MESSAGES.map((tpl, idx) => {
                const isSelected = safeGift.message.trim() === tpl;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => updateField('message', tpl)}
                    className={`pinner-gift-chip text-[10px] font-bold px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected ? 'is-active' : ''
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    <span className="line-clamp-1 max-w-[190px]">{tpl}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
