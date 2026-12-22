import React, { useState, useEffect } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { DEFAULT_HERO_SLIDES } from '../data/defaultBanners';

export default function HeroCarousel({ onExploreClick }) {
  const slides = [
    {
      id: 1,
      badge: 'قسم الرجالي والعالمية · تحطيم الأسعار',
      title: 'أحذية POOLOO وRolang الرجالية الفاخرة',
      subtitle: 'ماركات أحذية عالمية بجلد طبيعي وحياكة متقنة وألوان متعددة (جملي، بني داكن، أسود، كونياك) مع سكيتشرز الأصلي بضمان سنة.',
      buttonText: 'تسوق قسم الرجالي',
      image: '/images/banners/real-hero-mens.jpg',
      category: 'mens-shoes'
    },
    {
      id: 2,
      badge: 'عرض الثلاثية · اشتري قطعتين والثالثة مجاناً',
      title: 'معرض الحبيشي لماركات الأحذية — إب شارع العدين',
      subtitle: 'كعوب Jimmy Choo وZARA وMANGO وطقومات حقائب Chrisbella وصنادل كلاركس وR.D.T وتشكيلة الولادي والبناتي بتوصيل لكل المحافظات.',
      buttonText: 'تصفح الكعب والنسائي',
      image: '/images/banners/real-hero-womens.jpg',
      category: 'womens-shoes'
    },
    {
      id: 3,
      badge: 'أناقة وتوفير يومي · صنادل R.D.T وكلاركس',
      title: 'صنادل R.D.T وكوتشات سكيتشرز 12,000 ر.ي',
      subtitle: 'تشكيلة الصنادل الرجالية الجلدية والنسائية المبطنة والكوتشات الرياضية بأسعار تبدأ من 5,500 ر.ي حتى 25,000 ر.ي.',
      buttonText: 'تصفح الصنادل والكوتشات',
      image: '/images/banners/real-hero-sandals.jpg',
      category: 'sandals'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [dragStartX, setDragStartX] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (currentSlide >= slides.length) {
      setCurrentSlide(0);
    }
  }, [slides.length, currentSlide]);

  useEffect(() => {
    if (isDragging) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length, isDragging]);

  const handleDragStart = (clientX) => {
    setDragStartX(clientX);
    setIsDragging(true);
  };

  const handleDragEnd = (clientX) => {
    if (dragStartX === null || !isDragging) return;
    const diff = clientX - dragStartX;
    // Natural RTL swipe: dragging right (diff > 45) advances to next slide, dragging left (diff < -45) goes back
    if (diff > 45) {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    } else if (diff < -45) {
      setCurrentSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
    }
    setDragStartX(null);
    setIsDragging(false);
  };

  const slide = slides[currentSlide] || slides[0];

  return (
    <div className="storefront-hero relative w-full overflow-hidden bg-gradient-to-b from-amber-50/50 via-white to-amber-50/20 pt-2 pb-4 select-none">
      <div className="w-full max-w-[1600px] mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
        
        {/* Slide Frame with Split Stage so tall real shoe/store photos show 100% uncropped */}
        <div 
          className="relative rounded-3xl overflow-hidden shadow-md border border-amber-300/60 min-h-[300px] sm:min-h-[380px] lg:min-h-[430px] grid grid-cols-1 md:grid-cols-12 items-stretch bg-gradient-to-l from-[#1C1208] via-[#2C1A0B] to-[#3B230E] cursor-grab active:cursor-grabbing"
          onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
          onTouchEnd={(e) => handleDragEnd(e.changedTouches[0].clientX)}
          onMouseDown={(e) => handleDragStart(e.clientX)}
          onMouseUp={(e) => handleDragEnd(e.clientX)}
          onMouseLeave={() => {
            if (isDragging) {
              setIsDragging(false);
              setDragStartX(null);
            }
          }}
        >
          {/* Subtle gold ambient glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 left-12 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

          {/* Right Side (RTL Start): Rich Typography & Store Offer CTA */}
          <div className="md:col-span-7 relative z-10 p-6 sm:p-10 lg:p-14 flex flex-col justify-center items-start text-white space-y-3 sm:space-y-4">
            <div className="hero-badge inline-flex items-center gap-1.5 bg-[#B45309] border border-amber-400/40 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm">
              <span>{slide.badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-black leading-tight drop-shadow-sm tracking-tight text-white">
              {slide.title}
            </h2>

            <p className="text-xs sm:text-sm text-amber-100/95 leading-relaxed max-w-xl font-medium">
              {slide.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onExploreClick(slide.category)}
                className="hero-cta-btn bg-[#D97706] hover:bg-[#B45309] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-2xl shadow-lg shadow-black/30 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
              >
                <span>{slide.buttonText}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-bold text-amber-200/90 bg-white/10 border border-white/15 px-3 py-1.5 rounded-xl">
                الأسعار: 5,500 – 25,000 ر.ي
              </span>
            </div>
          </div>

          {/* Left Side (RTL End): Uncropped Real Storefront / Product Photography Stage */}
          <div className="md:col-span-5 relative z-10 p-4 sm:p-6 pb-12 md:pb-6 flex items-center justify-center bg-gradient-to-br from-amber-50/10 via-white/5 to-transparent">
            <div className="relative w-full h-60 sm:h-72 lg:h-[360px] rounded-2xl overflow-hidden bg-white/95 border-2 border-amber-300/70 shadow-2xl p-2 flex items-center justify-center">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-contain transition-all duration-700 pointer-events-none select-none rounded-xl"
                draggable="false"
              />
            </div>
          </div>

          {/* Compact Pagination Indicators */}
          <div className="absolute bottom-0.5 sm:bottom-2 right-3 sm:right-6 z-20 flex items-center gap-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                className="min-w-[22px] min-h-[22px] flex items-center justify-center p-0.5 rounded-full transition-transform active:scale-90 cursor-pointer"
                aria-label={`الانتقال إلى الشريحة ${idx + 1}`}
              >
                <span
                  className={`h-2 rounded-full transition-all duration-300 block ${
                    currentSlide === idx ? 'hero-dot-active w-8 bg-[#B45309] shadow-xs ring-1 ring-white/80' : 'w-2.5 bg-white/70 hover:bg-white'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
