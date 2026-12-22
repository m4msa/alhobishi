import React, { useState, useEffect, useRef } from 'react';
import { X, Sparkles, ArrowLeft, Volume2, VolumeX } from 'lucide-react';

const defaultStoriesList = [
  {
    id: 'mens-shoes',
    title: 'قسم الرجالي — أحذية POOLOO وRolang',
    subtitle: 'أحذية ولوفرز وجزمات رجالية من الجلد الطبيعي الفاخر وألوان متعددة من معرض إب – شارع العدين',
    tag: 'أحذية رجالية',
    image: '/images/shoes/real-mens-rolang-camel.jpg',
    video: '/videos/fb-mens-comeback.mp4',
    actionText: 'تسوق الأحذية الرجالية',
    categoryId: 'mens-shoes'
  },
  {
    id: 'womens-shoes',
    title: 'كعوب ZARA وJimmy Choo وMANGO',
    subtitle: 'تشكيلة دانتيل وتطريز عالمي وطقومات حقائب Chrisbella وMango بتفاصيل ملكية ساحرة',
    tag: 'كعب وأحذية نسائية',
    image: '/images/shoes/real-womens-jimmy-ivory-gold.jpg',
    video: '/videos/fb-womens-offer.mp4',
    actionText: 'تسوق الأحذية النسائية والكعب',
    categoryId: 'womens-shoes'
  },
  {
    id: 'sandals',
    title: 'صنادل R.D.T الرجالية وكلاركس الأصلي',
    subtitle: 'صنادل جلدية إصبعي وبسيرين للرجال، وصنادل وسليبرات نسائية فاخرة ضمن عرض الثلاثية مجاناً',
    tag: 'صنادل',
    image: '/images/shoes/real-sandal-rdt-tan-toe.jpg',
    video: '/videos/fb-triple-offer.mp4',
    actionText: 'تسوق الصنادل الفاخرة',
    categoryId: 'sandals'
  },
  {
    id: 'sneakers',
    title: 'كوتشات سكيتشرز الأصلي (ضمان سنة)',
    subtitle: 'عروض تحطيم الأسعار على الكوتشات الشبابية والرياضية والولادي والبناتي بتوصيل لكل المحافظات',
    tag: 'كوتشات وأطفال',
    image: '/images/shoes/fb-sneakers-skechers-poster.jpg',
    video: '/videos/fb-mens-skechers.mp4',
    actionText: 'تسوق قسم الكوتشات',
    categoryId: 'sneakers'
  }
];

export default function StoriesModal({
  isOpen,
  onClose,
  initialStoryIndex = 0,
  stories: propStories,
  onSelectCategory,
  onOpenProduct,
  storeSettings
}) {
  const stories = (propStories && propStories.length > 0) ? propStories : defaultStoriesList;

  const [currentIndex, setCurrentIndex] = useState(initialStoryIndex);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchStartY, setTouchStartY] = useState(null);
  const videoRef = useRef(null);
  const activeBarRef = useRef(null);

  // Sync with initialStoryIndex when opened
  useEffect(() => {
    if (isOpen) {
      const validIndex = Math.min(Math.max(0, initialStoryIndex), Math.max(0, stories.length - 1));
      setCurrentIndex(validIndex);
      setActiveVideoIndex(0);
      setIsMuted(false);
      if (activeBarRef.current) activeBarRef.current.style.width = '0%';
    } else {
      setIsMuted(false);
    }
  }, [isOpen, initialStoryIndex, stories.length]);

  // Reset active video index when changing stories
  useEffect(() => {
    setActiveVideoIndex(0);
    if (activeBarRef.current) activeBarRef.current.style.width = '0%';
  }, [currentIndex]);

  // Reset active bar when changing video within same story
  useEffect(() => {
    if (activeBarRef.current) activeBarRef.current.style.width = '0%';
  }, [activeVideoIndex]);

  // Lock body scroll only when modal is active, and ensure it always restores
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow || '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  const currentStory = stories[currentIndex] || stories[0] || {};
  const videoProducts = (currentStory?.videoProducts && currentStory.videoProducts.length > 0)
    ? currentStory.videoProducts
    : (currentStory?.video ? [{
        id: currentStory.id,
        name: currentStory.title,
        video: currentStory.video,
        image: currentStory.image,
        description: currentStory.subtitle
      }] : [{
        id: currentStory.id || 'single',
        name: currentStory.title,
        image: currentStory.image,
        description: currentStory.subtitle
      }]);

  const currentProduct = videoProducts[activeVideoIndex] || videoProducts[0] || {};
  const currentVideoSrc = currentProduct?.video || currentStory?.video;
  const targetProduct = (currentStory?.videoProducts && currentStory.videoProducts.length > 0)
    ? (currentStory.videoProducts[activeVideoIndex] || currentStory.videoProducts[0])
    : (currentStory?.products?.find((p) => p.video && p.video === currentVideoSrc) || (currentProduct?.price ? currentProduct : null));

  const handleNext = () => {
    if (activeBarRef.current) activeBarRef.current.style.width = '0%';
    if (activeVideoIndex < videoProducts.length - 1) {
      setActiveVideoIndex((v) => v + 1);
    } else if (currentIndex < stories.length - 1) {
      setCurrentIndex((c) => c + 1);
      setActiveVideoIndex(0);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (activeBarRef.current) activeBarRef.current.style.width = '0%';
    if (activeVideoIndex > 0) {
      setActiveVideoIndex((v) => v - 1);
    } else if (currentIndex > 0) {
      setCurrentIndex((c) => c - 1);
      setActiveVideoIndex(0);
    }
  };

  // Silky smooth 60fps / 120fps direct DOM progress tracking without stutter or jumps
  useEffect(() => {
    if (!isOpen || !stories.length) return;

    if (activeBarRef.current) {
      activeBarRef.current.style.width = '0%';
    }

    let animId;

    if (currentVideoSrc) {
      if (videoRef.current) {
        const vid = videoRef.current;
        vid.muted = isMuted;
        const p = vid.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err) => {
            if (err?.name === 'NotAllowedError' && !vid.muted) {
              vid.muted = true;
              setIsMuted(true);
              vid.play().catch(() => {});
            }
          });
        }
      }
      // 60fps direct hardware-synchronized video tracking
      const syncWithVideo = () => {
        const vid = videoRef.current;
        const bar = activeBarRef.current;
        if (vid && vid.duration && bar) {
          const pct = Math.min(100, Math.max(0, (vid.currentTime / vid.duration) * 100));
          bar.style.width = `${pct}%`;
        }
        animId = requestAnimationFrame(syncWithVideo);
      };
      animId = requestAnimationFrame(syncWithVideo);
    } else {
      // 60fps smooth 5-second progress for image slides
      const startTime = performance.now();
      const duration = 5000;
      const syncWithImage = (now) => {
        const elapsed = now - startTime;
        const pct = Math.min(100, (elapsed / duration) * 100);
        if (activeBarRef.current) {
          activeBarRef.current.style.width = `${pct}%`;
        }
        if (elapsed >= duration) {
          handleNext();
        } else {
          animId = requestAnimationFrame(syncWithImage);
        }
      };
      animId = requestAnimationFrame(syncWithImage);
    }

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [isOpen, currentIndex, activeVideoIndex, currentVideoSrc, videoProducts.length, stories.length]);

  const [dragOffsetY, setDragOffsetY] = useState(0);

  const onTouchStartHandler = (e) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  };

  const onTouchMoveHandler = (e) => {
    if (touchStartY !== null) {
      const currentY = e.touches[0].clientY;
      const diffY = currentY - touchStartY;
      const currentX = e.touches[0].clientX;
      const diffX = touchStartX !== null ? Math.abs(currentX - touchStartX) : 0;

      // Allow smooth pull-down gesture to dismiss
      if (diffY > 0 && diffY > diffX) {
        setDragOffsetY(diffY);
        if (e.cancelable) e.preventDefault();
      }
    }
  };

  const onTouchEndHandler = (e) => {
    if (touchStartX === null || touchStartY === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX;
    const diffY = e.changedTouches[0].clientY - touchStartY;

    // Swipe down to dismiss story
    if (diffY > 70 && diffY > Math.abs(diffX)) {
      setDragOffsetY(0);
      setTouchStartX(null);
      setTouchStartY(null);
      onClose();
      return;
    }

    setDragOffsetY(0);

    // Horizontal swipe for next / prev story
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 45) {
        handlePrev();
      } else if (diffX < -45) {
        handleNext();
      }
    }

    setTouchStartX(null);
    setTouchStartY(null);
  };

  if (!isOpen || !stories.length) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-hidden select-none"
      style={{ touchAction: 'none' }}
      onClick={onClose}
      onTouchStart={onTouchStartHandler}
      onTouchMove={onTouchMoveHandler}
      onTouchEnd={onTouchEndHandler}
    >
      {/* Close button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-5 left-5 z-20 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all"
        title="إغلاق الستوري"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Story Card Container */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="storefront-stories-modal relative w-full max-w-sm max-h-[92vh] h-[640px] rounded-3xl overflow-hidden shadow-2xl border border-white/20 flex flex-col justify-between bg-black transition-transform duration-75"
        style={{ 
          transform: dragOffsetY > 0 ? `translateY(${dragOffsetY}px)` : 'none',
          opacity: dragOffsetY > 0 ? Math.max(0.4, 1 - dragOffsetY / 300) : 1
        }}
      >
        
        {/* Top Segment Progress Bars (Gray Track with animated White Fill) */}
        <div className="absolute top-2.5 inset-x-4 z-30 flex items-center gap-1.5 pointer-events-none">
          {videoProducts.map((_, idx) => {
            const isPast = idx < activeVideoIndex;
            const isCurrent = idx === activeVideoIndex;

            return (
              <div 
                key={idx}
                className="h-1 flex-1 rounded-full bg-white/30 backdrop-blur-xs overflow-hidden"
              >
                <div 
                  ref={isCurrent ? activeBarRef : null}
                  className="h-full bg-white rounded-full"
                  style={{ 
                    width: isPast ? '100%' : '0%',
                    willChange: isCurrent ? 'width' : 'auto'
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Story Background Media (Video if present, otherwise Image) */}
        {currentVideoSrc ? (
          <video
            ref={videoRef}
            key={currentVideoSrc}
            src={currentVideoSrc}
            poster={currentProduct.image || currentStory.image}
            autoPlay
            muted={isMuted}
            playsInline
            onEnded={() => {
              if (activeBarRef.current) activeBarRef.current.style.width = '100%';
              handleNext();
            }}
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
        ) : (
          <img
            key={currentProduct.image || currentStory.image}
            src={currentProduct.image || currentStory.image}
            alt={currentProduct.name || currentStory.title}
            className="absolute inset-0 w-full h-full object-cover opacity-85 transition-opacity duration-300"
          />
        )}

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90 pointer-events-none" />

        {/* Story Header */}
        <div className="relative z-10 p-4 pt-6 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#B45309] to-amber-500 p-0.5 border border-white flex items-center justify-center text-white shadow-md shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-black flex items-center gap-1.5">
                <span className="truncate">{storeSettings?.storeName || 'الحبيشي لماركات الأحذية'}</span>
                <span className="story-badge text-[10px] bg-[#B45309] text-white px-2 py-0.5 rounded-full font-bold shrink-0">Story</span>
              </p>
              <span className="text-[11px] text-amber-200 font-bold block truncate">{currentStory.tag}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {currentVideoSrc && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted((prev) => !prev);
                }}
                className="w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer"
                title={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
                aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4 text-emerald-300" />}
              </button>
            )}
            {currentProduct.price && (
              <span className="story-price text-amber-300 font-extrabold text-sm bg-black/45 backdrop-blur-sm px-3 py-1 rounded-full border border-white/15 drop-shadow shrink-0">
                {currentProduct.price} ر.ي
              </span>
            )}
          </div>
        </div>

        {/* Navigation Touch / Click zones (No Arrows) */}
        <div className="absolute inset-y-24 inset-x-0 z-10 flex">
          <div className="w-1/2 h-full cursor-pointer" onClick={handlePrev} title="السابق" />
          <div className="w-1/2 h-full cursor-pointer" onClick={handleNext} title="التالي" />
        </div>

        {/* Story Bottom Content & CTA */}
        <div className="relative z-10 p-4 sm:p-5 space-y-3 text-center">
          <h3 className="text-white text-lg sm:text-xl font-black leading-tight drop-shadow-md line-clamp-2">
            {currentProduct.name || currentStory.title}
          </h3>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose(true);
              if (onOpenProduct && targetProduct?.id) {
                onOpenProduct(targetProduct, currentStory.categoryId || targetProduct.category || null);
              } else if (onSelectCategory && currentStory.categoryId) {
                onSelectCategory(currentStory.categoryId);
              }
            }}
            className="story-shop-btn w-full bg-gradient-to-r from-[#B45309] to-amber-500 hover:from-[#92400E] hover:to-amber-600 text-white text-xs sm:text-sm font-black py-3 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>الانتقال إلى المنتج</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}


