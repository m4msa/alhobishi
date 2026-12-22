import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Gift, X, Heart, Sparkles, ShoppingBag, CreditCard, Check, User, Phone, MessageSquareHeart } from 'lucide-react';
import { formatAddonPrice } from '../utils/catalogUtils';

const QUICK_GIFT_MESSAGES = [
  'هدية أنيقة من الحبيشي لماركات الأحذية، أتمنى أن تنال إعجابكم 🤍',
  'بارك الله لكم في الموهوب، وشكرتم الواهب، وبلغ أشده، ورُزقتم برّه ✨',
  'هدية من القلب لأجمل ملاك صغير، نتمنى لكم دوام الفرح والسرور 🎀',
  'أجمل التهاني بقدوم مولودكم الجديد، حفظه الله ورعاه 💐'
];

/**
 * Interactive, theme-colored modal for "أهدِ من تحب" (Send as a Gift).
 * Collects recipient name, optional phone, sender name (or anonymous), and gift card message.
 */
export default function SendGiftModal({
  isOpen = false,
  onClose,
  productName = '',
  unitPrice = 0,
  giftPrice = 0,
  quantity = 1,
  initialGiftDetails = null,
  onConfirmAddToCart,
  onConfirmDirectBuy
}) {
  const [recipientName, setRecipientName] = useState(initialGiftDetails?.recipientName || '');
  const [recipientPhone, setRecipientPhone] = useState(initialGiftDetails?.recipientPhone || '');
  const [senderName, setSenderName] = useState(initialGiftDetails?.senderName || '');
  const [hideSender, setHideSender] = useState(Boolean(initialGiftDetails?.hideSender));
  const [message, setMessage] = useState(initialGiftDetails?.message || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setRecipientName(initialGiftDetails?.recipientName || '');
      setRecipientPhone(initialGiftDetails?.recipientPhone || '');
      setSenderName(initialGiftDetails?.senderName || '');
      setHideSender(Boolean(initialGiftDetails?.hideSender));
      setMessage(initialGiftDetails?.message || '');
      setError('');
    }
  }, [isOpen, initialGiftDetails]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanGiftPrice = Math.max(0, Number(giftPrice) || 0);
  const totalPerUnit = Math.round(((Number(unitPrice) || 0) + cleanGiftPrice) * 100) / 100;
  const totalWithQty = Math.round(totalPerUnit * Math.max(1, quantity) * 100) / 100;

  const buildGiftPayload = () => {
    const trimmedRecipient = recipientName.trim();
    if (!trimmedRecipient) {
      setError('يرجى كتابة اسم المُهدى إليه لإتمام إرسال الهدية.');
      return null;
    }
    setError('');
    return {
      recipientName: trimmedRecipient,
      recipientPhone: recipientPhone.trim(),
      senderName: hideSender ? '' : senderName.trim(),
      hideSender: Boolean(hideSender),
      message: message.trim(),
      giftPrice: cleanGiftPrice
    };
  };

  const handleAction = (mode) => {
    const giftPayload = buildGiftPayload();
    if (!giftPayload) return;
    if (mode === 'direct' && typeof onConfirmDirectBuy === 'function') {
      onConfirmDirectBuy(giftPayload);
    } else if (typeof onConfirmAddToCart === 'function') {
      onConfirmAddToCart(giftPayload);
    }
    if (onClose) onClose();
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-[80] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
      dir="rtl"
    >
      <div
        className="pinner-gift-modal w-full max-w-lg rounded-3xl shadow-2xl border overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="pinner-gift-modal-header px-5 py-4 flex items-center justify-between border-b">
          <div className="flex items-center gap-2.5">
            <div className="pinner-gift-icon-box w-10 h-10 rounded-2xl flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black pinner-gift-title">أهدِ من تحب</h3>
              <p className="text-[11px] font-medium pinner-gift-subtitle line-clamp-1">
                {productName}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-black/5 text-slate-500 transition-colors cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[72vh] overflow-y-auto">
          {/* Gift Wrap Price Note */}
          <div className="pinner-gift-banner px-3.5 py-2.5 rounded-2xl border flex items-center justify-between gap-2 text-xs font-bold">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>تغليف هدية فاخر + بطاقة إهداء أنيقة</span>
            </span>
            <span className="font-black shrink-0">
              {cleanGiftPrice > 0 ? `+ ${formatAddonPrice(cleanGiftPrice)} ر.ي` : 'مجاناً 🎁'}
            </span>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold px-3.5 py-2.5 rounded-xl">
              {error}
            </div>
          )}

          {/* Recipient Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold pinner-gift-title flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 pinner-gift-accent" />
                <span>اسم المُهدى إليه *</span>
              </label>
              <input
                type="text"
                maxLength={80}
                value={recipientName}
                onChange={(e) => {
                  setRecipientName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="مثال: أم سارة / محمد"
                className="pinner-gift-input w-full rounded-xl px-3.5 py-2.5 text-xs font-bold border outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-extrabold pinner-gift-title flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 pinner-gift-accent" />
                <span>جوال المُهدى إليه (اختياري)</span>
              </label>
              <input
                type="tel"
                maxLength={25}
                dir="ltr"
                value={recipientPhone}
                onChange={(e) => setRecipientPhone(e.target.value)}
                placeholder="05XXXXXXXX"
                className="pinner-gift-input w-full rounded-xl px-3.5 py-2.5 text-xs font-bold border outline-none text-right transition-all"
              />
            </div>
          </div>

          {/* Sender Name + Anonymous Toggle */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-extrabold pinner-gift-title flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 pinner-gift-accent" />
                <span>اسم المُرسِل (اختياري)</span>
              </label>
              <label className="inline-flex items-center gap-1.5 text-[11px] font-bold pinner-gift-subtitle cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={hideSender}
                  onChange={(e) => setHideSender(e.target.checked)}
                  className="w-3.5 h-3.5 rounded cursor-pointer"
                  style={{ accentColor: 'var(--pinner-price, var(--store-accent, #B45309))' }}
                />
                <span>إرسال كهدية مفاجئة (بدون اسم)</span>
              </label>
            </div>
            {!hideSender && (
              <input
                type="text"
                maxLength={80}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="اسمك ليظهر على بطاقة الإهداء"
                className="pinner-gift-input w-full rounded-xl px-3.5 py-2.5 text-xs font-bold border outline-none transition-all"
              />
            )}
          </div>

          {/* Gift Card Message + Ready Templates */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold pinner-gift-title flex items-center gap-1.5">
              <MessageSquareHeart className="w-3.5 h-3.5 pinner-gift-accent" />
              <span>عبارة بطاقة الإهداء (اختياري)</span>
            </label>
            <textarea
              rows={3}
              maxLength={280}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اكتب رسالتك الدافئة التي ستُطبع على بطاقة الهدية..."
              className="pinner-gift-input w-full rounded-xl px-3.5 py-2.5 text-xs font-medium border outline-none resize-none transition-all"
            />
            <div className="flex flex-wrap gap-1.5">
              {QUICK_GIFT_MESSAGES.map((tpl, idx) => {
                const isSelected = message.trim() === tpl;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMessage(tpl)}
                    className={`pinner-gift-chip text-[10px] font-bold px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected ? 'is-active' : ''
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    <span className="line-clamp-1 max-w-[210px]">{tpl}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t pinner-gift-modal-footer space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold px-1">
            <span className="pinner-gift-subtitle">الإجمالي مع الهدية (الكمية: {quantity}):</span>
            <span className="pinner-gift-accent text-base font-black">{totalWithQty} ر.ي</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleAction('cart')}
              className="pinner-gift-primary-btn w-full py-3 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>أضف الهدية للسلة</span>
            </button>
            {typeof onConfirmDirectBuy === 'function' && (
              <button
                type="button"
                onClick={() => handleAction('direct')}
                className="pinner-gift-outline-btn w-full py-3 px-4 rounded-xl text-xs font-black border-2 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>إتمام إرسال الهدية الآن</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
}
