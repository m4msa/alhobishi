import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Plus,
  Trash2,
  Upload,
  ArrowUp,
  ArrowDown,
  Save,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon
} from 'lucide-react';
import { DEFAULT_HERO_SLIDES } from '../data/defaultBanners';
import { compressImageFile, formatBytes } from '../utils/mediaCompressor';

export default function BannersManagerSection({
  storeSettings,
  categories = [],
  onSaveSettings,
  showToast = () => {}
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [slides, setSlides] = useState(() =>
    Array.isArray(storeSettings?.heroSlides) && storeSettings.heroSlides.length > 0
      ? storeSettings.heroSlides
      : DEFAULT_HERO_SLIDES
  );

  useEffect(() => {
    if (Array.isArray(storeSettings?.heroSlides) && storeSettings.heroSlides.length > 0) {
      setSlides(storeSettings.heroSlides);
    }
  }, [storeSettings?.heroSlides]);

  const categoryOptions = [
    { id: 'all', name: 'جميع المنتجات' },
    ...(Array.isArray(categories)
      ? categories.filter((c) => c && c.id && c.id !== 'all' && c.type !== 'banner')
      : [])
  ];

  const updateSlideField = (idx, field, value) => {
    setSlides((prev) => prev.map((s, i) => (i === idx ? { ...s, [field]: value } : s)));
  };

  const handleMoveSlide = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= slides.length) return;
    setSlides((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, moved);
      return copy;
    });
  };

  const handleAddSlide = () => {
    const firstCat = categoryOptions[1]?.id || 'all';
    setSlides((prev) => [
      ...prev,
      {
        id: Date.now(),
        badge: 'الحبيشي لماركات الأحذية • إب',
        title: 'عنوان الإعلان الجديد',
        subtitle: 'وصف قصير وجذاب للعرض أو القسم...',
        buttonText: 'تصفحي القسم',
        image: '/images/banners/real-hero-mens.jpg',
        category: firstCat
      }
    ]);
    showToast('تمت إضافة شريحة جديدة — لا تنسَ حفظ الشرائح.');
  };

  const handleDeleteSlide = (idx) => {
    if (slides.length <= 1) {
      showToast('يجب الإبقاء على شريحة واحدة على الأقل في البنر العلوي.');
      return;
    }
    setSlides((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleUploadSlideImage = async (idx, file) => {
    if (!file) return;
    try {
      const res = await compressImageFile(file, 'banner');
      updateSlideField(idx, 'image', res.dataUrl);
      if (res.savingsPercent > 0) {
        showToast(`تم ضغط صورة الشريحة: ${formatBytes(res.originalSize)} ← ${formatBytes(res.compressedSize)} (-${res.savingsPercent}%)`);
      }
    } catch (err) {
      showToast(err?.message || 'تعذر ضغط صورة الشريحة.');
    }
  };

  const handleSave = async () => {
    if (typeof onSaveSettings !== 'function') return;
    setIsSaving(true);
    try {
      await onSaveSettings({
        ...storeSettings,
        heroSlides: slides
      });
      showToast('تم حفظ شرائح البنر العلوي بنجاح! ✨');
    } catch {
      showToast('تعذر حفظ شرائح البنر العلوي.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-right hover:bg-slate-50/70 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--admin-accent, #B45309) 12%, var(--admin-card-bg, #FFFFFF))',
              borderColor: 'color-mix(in srgb, var(--admin-accent, #B45309) 28%, var(--admin-border, #E2E8F0))'
            }}
          >
            <Sparkles className="w-5 h-5" style={{ color: 'var(--admin-accent, #B45309)' }} />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm sm:text-base font-black text-slate-900">
              البنر الإعلاني العلوي (الشرائح المتحركة)
            </h4>
            <p className="text-[11px] text-slate-500 truncate">
              عدد الشرائح: <strong className="text-slate-800">{slides.length}</strong> • أما البنرات بين الأقسام فتُدار مباشرة ضمن البطاقات بالأسفل
            </p>
          </div>
        </div>
        <div
          className="flex items-center gap-2 shrink-0 text-xs font-bold"
          style={{ color: 'var(--admin-accent, #B45309)' }}
        >
          <span className="hidden sm:inline">{isOpen ? 'إخفاء المحرر' : 'تعديل الشرائح'}</span>
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-slate-100 p-4 sm:p-6 space-y-4 bg-slate-50/40">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] text-slate-500">تظهر هذه الشرائح في أعلى الصفحة الرئيسية — يتم ضغط الصور المرفوعة تلقائياً إلى WebP.</p>
            <button
              type="button"
              onClick={handleAddSlide}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>إضافة شريحة</span>
            </button>
          </div>

          <div className="space-y-3">
            {slides.map((slide, idx) => (
              <div
                key={slide.id ?? idx}
                className="bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                  <span className="text-xs font-black text-slate-800">شريحة رقم {idx + 1}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMoveSlide(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      title="تحريك لأعلى"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveSlide(idx, 1)}
                      disabled={idx === slides.length - 1}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      title="تحريك لأسفل"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSlide(idx)}
                      className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="حذف الشريحة"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                  <div className="md:col-span-4 space-y-2">
                    <div className="relative h-28 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
                      {slide.image ? (
                        <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-slate-300" />
                      )}
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        dir="ltr"
                        value={slide.image || ''}
                        onChange={(e) => updateSlideField(idx, 'image', e.target.value)}
                        placeholder="/images/banners/..."
                        className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-[11px] font-mono text-left outline-none focus:border-[#B45309]"
                      />
                      <label className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 shrink-0">
                        <Upload className="w-3 h-3" />
                        <span>رفع</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            handleUploadSlideImage(idx, file);
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">الشارة العلوية (فوق العنوان)</label>
                      <input
                        type="text"
                        value={slide.badge || ''}
                        onChange={(e) => updateSlideField(idx, 'badge', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold outline-none focus:border-[#B45309]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">القسم المرتبط عند الضغط</label>
                      <select
                        value={slide.category || 'all'}
                        onChange={(e) => updateSlideField(idx, 'category', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold outline-none focus:border-[#B45309]"
                      >
                        {categoryOptions.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">العنوان الرئيسي</label>
                      <input
                        type="text"
                        value={slide.title || ''}
                        onChange={(e) => updateSlideField(idx, 'title', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold outline-none focus:border-[#B45309]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">الوصف</label>
                      <input
                        type="text"
                        value={slide.subtitle || ''}
                        onChange={(e) => updateSlideField(idx, 'subtitle', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#B45309]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">نص الزر</label>
                      <input
                        type="text"
                        value={slide.buttonText || ''}
                        onChange={(e) => updateSlideField(idx, 'buttonText', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold outline-none focus:border-[#B45309]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              style={{
                backgroundColor: 'var(--admin-accent, #B45309)',
                color: 'var(--admin-accent-text, #FFFFFF)'
              }}
              className="hover:opacity-90 disabled:opacity-60 font-bold px-6 py-2.5 rounded-2xl text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'جارٍ الحفظ...' : 'حفظ شرائح البنر العلوي'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
