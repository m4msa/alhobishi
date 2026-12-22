import React from 'react';
import { Banknote, Building2, CreditCard } from 'lucide-react';

/**
 * Crisp, device-independent SVG brand logos for Yemeni wallets & payment methods.
 * Supports optional custom logoUrl uploaded by the Admin.
 */
export default function PaymentMethodLogo({ methodId, logoUrl = '', size = 'md' }) {
  const sizeClass = size === 'sm' ? 'h-5' : 'h-6';

  if (logoUrl && typeof logoUrl === 'string' && logoUrl.trim()) {
    return (
      <img
        src={logoUrl}
        alt={methodId || 'payment'}
        className={`${sizeClass} max-w-[68px] object-contain rounded shrink-0`}
      />
    );
  }

  switch (methodId) {
    case 'cod':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-black shrink-0">
          <Banknote className="w-3.5 h-3.5" />
          <span>عند الاستلام</span>
        </span>
      );

    case 'jaib':
      return (
        <span
          className={`inline-flex items-center justify-center gap-1 px-2 rounded-md text-white shadow-2xs ${sizeClass} shrink-0`}
          style={{ background: 'linear-gradient(135deg, #E53935 0%, #B71C1C 100%)' }}
          dir="ltr"
          aria-label="محفظة جيب Jaib"
        >
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
            <rect x="2" y="4.5" width="16" height="11" rx="2.5" stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M12.5 8.5h5.5v3h-5.5a1.5 1.5 0 0 1 0-3Z" fill="#FFFFFF" />
            <circle cx="13.8" cy="10" r="0.8" fill="#B71C1C" />
          </svg>
          <span className="text-[11px] font-black tracking-tight leading-none">jaib</span>
        </span>
      );

    case 'jawali':
      return (
        <span
          className={`inline-flex items-center justify-center gap-1 px-2 rounded-md text-white shadow-2xs ${sizeClass} shrink-0`}
          style={{ background: 'linear-gradient(135deg, #00A859 0%, #007A3D 100%)' }}
          dir="ltr"
          aria-label="محفظة جوالي Jawali"
        >
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
            <rect x="5" y="2" width="10" height="16" rx="2.2" stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M8 14.5h4" stroke="#FCD34D" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M7.5 7.5a3.5 3.5 0 0 1 5 0" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <span className="text-[10px] font-black tracking-tight leading-none">Jawali</span>
        </span>
      );

    case 'kuraimi':
      return (
        <span
          className={`inline-flex items-center justify-center gap-1 px-2 rounded-md text-white shadow-2xs ${sizeClass} shrink-0`}
          style={{ background: 'linear-gradient(135deg, #0B2E6B 0%, #1E3A8A 100%)' }}
          dir="rtl"
          aria-label="الكريمي جوال"
        >
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
            <path d="M10 2.5 3.5 6.5v1h13v-1L10 2.5Z" fill="#FBBF24" />
            <path d="M5 9v6M10 9v6M15 9v6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M3.5 16.5h13" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span className="text-[10px] font-black leading-none text-amber-200">الكريمي</span>
        </span>
      );

    case 'mfloos':
      return (
        <span
          className={`inline-flex items-center justify-center gap-1 px-2 rounded-md text-white shadow-2xs ${sizeClass} shrink-0`}
          style={{ background: 'linear-gradient(135deg, #6D28D9 0%, #4C1D95 100%)' }}
          dir="ltr"
          aria-label="إم فلوس M-Floos"
        >
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="8" fill="#FBBF24" />
            <path d="M6 13.5V7l4 4.2L14 7v6.5" stroke="#4C1D95" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[10px] font-black tracking-tight leading-none">M-Floos</span>
        </span>
      );

    case 'cash':
      return (
        <span
          className={`inline-flex items-center justify-center gap-1 px-2 rounded-md text-white shadow-2xs ${sizeClass} shrink-0`}
          style={{ background: 'linear-gradient(135deg, #F97316 0%, #C2410C 100%)' }}
          dir="ltr"
          aria-label="محفظة كاش Cash"
        >
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="7.5" stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M12.3 7.5a2.8 2.8 0 0 0-4.6 2.5 2.8 2.8 0 0 0 4.6 2.5" stroke="#FEF08A" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
          <span className="text-[10.5px] font-black tracking-tight leading-none">Cash</span>
        </span>
      );

    case 'mobile-money':
      return (
        <span
          className={`inline-flex items-center justify-center gap-1 px-2 rounded-md text-white shadow-2xs ${sizeClass} shrink-0`}
          style={{ background: 'linear-gradient(135deg, #DC2626 0%, #881337 100%)' }}
          dir="ltr"
          aria-label="موبايل موني Mobile Money"
        >
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="7.5" fill="#FFFFFF" fillOpacity="0.18" stroke="#FDE047" strokeWidth="1.4" />
            <path d="M5.5 13V7.5L8 10.5l2-3 2 3 2.5-3V13" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[10px] font-black tracking-tight leading-none">M.Money</span>
        </span>
      );

    case 'pyes':
      return (
        <span
          className={`inline-flex items-center justify-center gap-1 px-2 rounded-md text-white shadow-2xs ${sizeClass} shrink-0`}
          style={{ background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)' }}
          dir="ltr"
          aria-label="محفظة بيس Pyes"
        >
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="7.5" fill="#FFFFFF" />
            <path d="M6.5 10.2 8.9 12.6 13.7 7.6" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[11px] font-black tracking-tight leading-none">Pyes</span>
        </span>
      );

    case 'onecash':
      return (
        <span
          className={`inline-flex items-center justify-center gap-1 px-2 rounded-md text-white shadow-2xs ${sizeClass} shrink-0`}
          style={{ background: 'linear-gradient(135deg, #0284C7 0%, #0F172A 100%)' }}
          dir="ltr"
          aria-label="ون كاش OneCash"
        >
          <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-sky-300 text-slate-950 text-[9px] font-black leading-none">
            1
          </span>
          <span className="text-[10px] font-black tracking-tight leading-none">OneCash</span>
        </span>
      );

    case 'floosak':
      return (
        <span
          className={`inline-flex items-center justify-center gap-1 px-2 rounded-md border border-amber-400 shadow-2xs ${sizeClass} shrink-0`}
          style={{ background: 'linear-gradient(135deg, #FACC15 0%, #F59E0B 100%)', color: '#0F172A' }}
          dir="ltr"
          aria-label="محفظة فلوسك Floosak"
        >
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
            <rect x="2.5" y="2.5" width="15" height="15" rx="4" fill="#0F172A" />
            <path d="M7.5 14V6.2h5.2M7.5 10h4" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[10px] font-black tracking-tight leading-none">Floosak</span>
        </span>
      );

    case 'bank-transfer':
      return (
        <span className={`inline-flex items-center gap-1 px-2 rounded-md bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-black ${sizeClass} shrink-0`}>
          <Building2 className="w-3.5 h-3.5" />
          <span>تحويل بنكي</span>
        </span>
      );

    default:
      return (
        <span className={`inline-flex items-center justify-center px-1.5 rounded-md bg-slate-100 border border-slate-200 text-slate-600 ${sizeClass} shrink-0`}>
          <CreditCard className="w-3.5 h-3.5" />
        </span>
      );
  }
}
