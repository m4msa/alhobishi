import React, { useState } from 'react';
import { ArrowRight, MessageCircle, Phone, Mail, Clock, ShieldCheck, Truck, Sparkles, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

export default function HelpView({ onReturnHome }) {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'كيف أختار المقاس المناسب عند طلب الأحذية؟',
      a: 'تتوفر كافة منتجاتنا بالمقاسات الأوروبية القياسية (36-41 للنسائي و40-45 للرجالي و20-34 للأطفال)، مع توضيح تفاصيل القالب في صفحة كل حذاء لمساعدتك على اختيار المقاس الأدق.'
    },
    {
      q: 'كم يستغرق تجهيز وتوصيل الطلب؟',
      a: 'يتم تجهيز طلبات الأحذية وشحنها خلال 24 ساعة من تأكيد الطلب، ويصل التوصيل السريع لكافة المدن والمناطق خلال 1 إلى 4 أيام عمل.'
    },
    {
      q: 'ما هي طرق الدفع المتاحة في المتجر؟',
      a: 'نوفر الدفع عند الاستلام عند توصيل طلبك في إب وجميع المحافظات، بالإضافة إلى الدفع عبر محفظة جيب، محفظة جوالي، الكريمي جوال، إم فلوس، كاش، موبايل موني، بيس، ون كاش، وفلوسك وجميع المحافظ اليمنية مع إدخال الرقم المرجعي للعملية.'
    },
    {
      q: 'هل تتوفر خدمة التغليف الفاخر وكرت الإهداء؟',
      a: 'نعم! نوفر خيار التغليف الفاخر والنقش أو كرت الإهداء مجاناً على التشكيلات الفاخرة المختارة لإهدائها بأجمل صورة.'
    },
    {
      q: 'ما هي سياسة الاستبدال والاسترجاع للمقاسات؟',
      a: 'نضمن لك استبدال المقاس أو استرجاع الطلب بكل سهولة خلال 7 أيام من تاريخ الاستلام، بشرط بقاء الحذاء بحالته الأصلية وفي علبته.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6">
      {/* Quick Contact Channels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* WhatsApp Card */}
        <a
          href={`https://wa.me/967777711082?text=${encodeURIComponent('مرحباً، لدي استفسار حول منتجات متجر الحبيشي لماركات الأحذية')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-xs hover:shadow-md transition-all group flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <h4 className="font-black text-slate-800 text-sm">محادثة واتساب مباشرة</h4>
            <p className="text-[11px] text-slate-400">رد فوري خلال دقائق معدودة</p>
            <span className="text-xs font-bold text-emerald-600 inline-block pt-1">ابدأ المحادثة الآن</span>
          </div>
        </a>

        {/* Phone Support */}
        <a
          href="tel:+967777711082"
          className="bg-white p-5 rounded-3xl border border-amber-100 shadow-xs hover:shadow-md transition-all group flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#B45309] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Phone className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <h4 className="font-black text-slate-800 text-sm">الاتصال المباشر</h4>
            <p className="text-[11px] text-slate-400 font-mono" dir="ltr">+967 777 711 082</p>
            <span className="text-xs font-bold text-[#B45309] inline-block pt-1">اتصل بنا</span>
          </div>
        </a>

        {/* Working Hours */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-[#B45309]" />
          </div>
          <div className="space-y-0.5">
            <h4 className="font-black text-slate-800 text-sm">ساعات العمل</h4>
            <p className="text-[11px] text-slate-400">طوال أيام الأسبوع</p>
            <span className="text-xs font-bold text-slate-700 inline-block pt-1">24 ساعة متواصلة</span>
          </div>
        </div>

      </div>

      {/* Trust Pillars */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="font-black text-slate-900 text-base border-b border-amber-100 pb-3">
          مميزات التسوق مع الحبيشي لماركات الأحذية
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#B45309] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-800 text-xs sm:text-sm">تفصيل ملكي مجاني</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                تغليف وإهداء فاخر مع إمكانية النقش أو كرت الإهداء بأرقى التفاصيل
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#B45309] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-800 text-xs sm:text-sm">توصيل آمن وسريع</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                تغليف فاخر وشحن مبرد ومعتمد يحافظ على جودة ونظافة القطع
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#B45309] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-800 text-xs sm:text-sm">ضمان الجودة الذهبي</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                جلود طبيعية وخامات أصلية مختارة بعناية من أرقى الماركات العالمية
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="font-black text-slate-900 text-base border-b border-amber-100 pb-3">
          الأسئلة الأكثر شيوعاً
        </h3>

        <div className="space-y-2.5">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx}
                className="border border-slate-100 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-right flex items-center justify-between gap-3 hover:bg-amber-50/50 transition-colors font-bold text-xs sm:text-sm text-slate-800"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#B45309] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="p-4 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-100/60 bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

