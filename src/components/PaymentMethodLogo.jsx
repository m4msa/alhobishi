import React from 'react';
import { Banknote, Building2, CreditCard } from 'lucide-react';

/**
 * Official Yemeni wallet app icons downloaded from Google Play Store.
 * Supports optional custom logoUrl uploaded by the Admin.
 */
const OFFICIAL_WALLET_ICONS = {
  jaib: { src: '/images/wallets/jaib.png', alt: 'محفظة جيب' },
  jawali: { src: '/images/wallets/jawali.png', alt: 'محفظة جوالي' },
  kuraimi: { src: '/images/wallets/kuraimi.png', alt: 'الكريمي جوال' },
  mfloos: { src: '/images/wallets/mfloos.png', alt: 'محفظة إم فلوس' },
  cash: { src: '/images/wallets/cash.png', alt: 'محفظة كاش' },
  'mobile-money': { src: '/images/wallets/mobile-money.png', alt: 'موبايل موني' },
  pyes: { src: '/images/wallets/pyes.png', alt: 'بيس بنك الأمل' },
  onecash: { src: '/images/wallets/onecash.png', alt: 'ون كاش' },
  floosak: { src: '/images/wallets/floosak.png', alt: 'محفظة فلوسك' }
};

export default function PaymentMethodLogo({ methodId, logoUrl = '', size = 'md' }) {
  const iconBoxClass = size === 'sm' ? 'w-6 h-6 rounded-md' : 'w-7 h-7 rounded-lg';

  if (logoUrl && typeof logoUrl === 'string' && logoUrl.trim()) {
    return (
      <img
        src={logoUrl}
        alt={methodId || 'payment'}
        className={`${iconBoxClass} object-contain bg-white border border-slate-200/80 shadow-2xs shrink-0`}
      />
    );
  }

  if (methodId === 'cod') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-black shrink-0">
        <Banknote className="w-3.5 h-3.5" />
        <span>عند الاستلام</span>
      </span>
    );
  }

  if (methodId === 'bank-transfer') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-black shrink-0">
        <Building2 className="w-3.5 h-3.5" />
        <span>تحويل بنكي</span>
      </span>
    );
  }

  const official = OFFICIAL_WALLET_ICONS[methodId];
  if (official) {
    return (
      <img
        src={official.src}
        alt={official.alt}
        loading="lazy"
        className={`${iconBoxClass} object-cover bg-white border border-slate-200/80 shadow-2xs shrink-0`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center justify-center bg-slate-100 border border-slate-200 text-slate-600 ${iconBoxClass} shrink-0`}>
      <CreditCard className="w-3.5 h-3.5" />
    </span>
  );
}
