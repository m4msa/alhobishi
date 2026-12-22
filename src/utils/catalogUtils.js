/**
 * الحبيشي لماركات الأحذية - Catalog & Product Utility Functions
 * Centralized helpers for media building, category filtering, discount calculations,
 * color resolution, and robust fallbacks.
 */

// Luxury royal-gold fallback image for missing or failed product/category images
export const FALLBACK_IMAGE = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600" fill="none">
  <rect width="600" height="600" fill="#FFFBEB"/>
  <circle cx="300" cy="260" r="110" fill="#FEF3C7"/>
  <path d="M225 305C245 270 280 250 320 265L375 290C388 296 392 315 380 322H220C215 322 218 312 225 305Z" fill="#B45309"/>
  <path d="M220 330H380" stroke="#D97706" stroke-width="5" stroke-linecap="round"/>
  <text x="300" y="420" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="bold" fill="#B45309" text-anchor="middle">الحبيشي لماركات الأحذية</text>
  <text x="300" y="452" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#94A3B8" text-anchor="middle">الصورة غير متوفرة</text>
</svg>
`.trim());

const EXTERNAL_STOCK_MEDIA_RE = /^https?:\/\/(images\.unsplash\.com|source\.unsplash\.com|images\.pexels\.com)\//i;

/**
 * Replaces external stock image URLs (such as cached Unsplash links in localStorage)
 * with a real local Al-Hubaishi image or fallback.
 */
export function ensureLocalStoreImage(url, fallback = '/images/banners/real-hero-mens.jpg') {
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed || EXTERNAL_STOCK_MEDIA_RE.test(trimmed)) return fallback;
  return trimmed;
}

/**
 * Gracefully handles image load errors by setting the fallback placeholder
 * and removing the error listener to prevent infinite loops.
 */
export function handleImageError(event, fallback = FALLBACK_IMAGE) {
  if (event?.currentTarget && event.currentTarget.src !== fallback) {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallback;
  }
}

/**
 * Builds a unified list of media items (video + images) for a product.
 * Guarantees at least one valid media item and properly flags the primary item.
 */
export function buildProductMediaItems(product) {
  if (!product) return [{ type: 'image', url: FALLBACK_IMAGE, isPrimary: true }];

  const rawImages = (Array.isArray(product.images) && product.images.length > 0
    ? product.images.filter(Boolean)
    : [product.image].filter(Boolean)
  ).map((img) => ensureLocalStoreImage(img, '/images/banners/real-hero-mens.jpg'));

  const images = rawImages.length > 0 ? rawImages : [FALLBACK_IMAGE];
  const mediaItems = [];

  const hasVideo = Boolean(product.video && typeof product.video === 'string' && product.video.trim());
  const isVideoPrimary = hasVideo && product.primaryMediaType === 'video';

  if (isVideoPrimary) {
    mediaItems.push({ type: 'video', url: product.video, isPrimary: true });
    images.forEach((img, idx) => {
      mediaItems.push({ type: 'image', url: img, isPrimary: false, originalIndex: idx });
    });
  } else {
    const primaryImgIndex = typeof product.primaryImageIndex === 'number' ? product.primaryImageIndex : 0;
    images.forEach((img, idx) => {
      const isPrimary = idx === primaryImgIndex || (primaryImgIndex >= images.length && idx === 0);
      mediaItems.push({ type: 'image', url: img, isPrimary, originalIndex: idx });
    });
    if (hasVideo) {
      mediaItems.push({ type: 'video', url: product.video, isPrimary: false });
    }
  }

  // Ensure exactly one item is marked primary
  if (!mediaItems.some(item => item.isPrimary) && mediaItems.length > 0) {
    mediaItems[0].isPrimary = true;
  }

  return mediaItems;
}

/**
 * Calculates discount percentage between original price and current price.
 */
export function calculateDiscountPercent(originalPrice, currentPrice) {
  const orig = Number(originalPrice);
  const curr = Number(currentPrice);
  if (!orig || !curr || orig <= curr) return 0;
  return Math.round(((orig - curr) / orig) * 100);
}

/**
 * Determines whether a product requires options/customization selection before checkout.
 */
export function hasProductOptions(product) {
  if (!product) return false;
  return Boolean(
    product.hasCustomName === true ||
    (Array.isArray(product.availableSizes) && product.availableSizes.length > 0) ||
    (Array.isArray(product.availableColors) && product.availableColors.length > 0) ||
    (Array.isArray(product.addonOptions) && product.addonOptions.length > 0)
  );
}

/**
 * Adaptive typography and line-clamping classes based on title length
 * to prevent clipping and maintain harmonious card grid heights.
 */
export function getTitleClampingStyle(name = '') {
  const len = (name || '').trim().length;
  if (len > 55) {
    return 'text-[9.5px] xs:text-[10px] sm:text-[11px] leading-tight line-clamp-3';
  }
  if (len > 35) {
    return 'text-[11px] xs:text-[11.5px] sm:text-xs leading-snug line-clamp-2';
  }
  if (len > 22) {
    return 'text-[11.5px] xs:text-xs sm:text-[13px] leading-snug line-clamp-2';
  }
  return 'text-xs sm:text-sm leading-normal line-clamp-2';
}

/**
 * Standard color mapping for footwear store themes.
 */
export const COLOR_CLASS_MAP = {
  'أسود ملكي': 'bg-slate-900',
  'بني شوكولاتة': 'bg-amber-950',
  'بني جملي': 'bg-amber-700',
  'عسلي': 'bg-amber-600',
  'صحراوي': 'bg-amber-300',
  'ذهبي ملكي': 'bg-amber-500',
  'ذهبي شامبين': 'bg-yellow-400',
  'أبيض ناصع': 'bg-slate-100',
  'بيج كريمي': 'bg-amber-100',
  'رمادي ناعم': 'bg-slate-400',
  'كحلي فاخر': 'bg-blue-900',
  'عنابي فاخر': 'bg-rose-900',
  'أحمر رياضي': 'bg-red-600',
  'زيتوني': 'bg-lime-700',
  'أزرق سماوي': 'bg-sky-400',
  'وردي هادئ': 'bg-pink-300',
  'بني كونياك': 'bg-amber-800',
  'سكري كريمي': 'bg-stone-100',
  'أخضر زمردي': 'bg-emerald-800',
  'فضي كلاسيكي': 'bg-slate-300'
};

/**
 * Standard engraving/gift ribbon colors for luxury footwear boxes.
 */
export const THREAD_COLORS = ['ذهبي ملكي', 'فضي كلاسيكي', 'أسود لامع', 'بني برونزي', 'كحلي فاخر'];

/**
 * Default shoe sizes when a product does not specify available sizes.
 */
export const DEFAULT_SIZES = ['38', '39', '40', '41', '42', '43', '44'];

/**
 * Normalizes product colors into comprehensive objects supporting:
 * 1. Name only (type: 'name')
 * 2. Name with color swatch / picker (type: 'color', hex)
 * 3. Name with image thumbnail (type: 'image', imageUrl, imageIndex)
 * Optional image linking flips main gallery image on selection.
 */
export function normalizeProductColors(availableColors) {
  if (!Array.isArray(availableColors) || availableColors.length === 0) {
    return [];
  }
  return availableColors.map((c, idx) => {
    if (typeof c === 'string') {
      return {
        id: `color-${idx}-${c}`,
        name: c,
        type: 'color',
        bg: COLOR_CLASS_MAP[c] || 'bg-brand-200',
        hex: null,
        imageUrl: null,
        imageIndex: null
      };
    }
    const colorName = c.name || `لون ${idx + 1}`;
    const deducedType = c.type || (c.imageUrl ? 'image' : (c.hex ? 'color' : 'name'));
    return {
      id: c.id || `color-${idx}-${colorName}`,
      name: colorName,
      type: deducedType,
      bg: c.bg || COLOR_CLASS_MAP[colorName] || 'bg-brand-200',
      hex: c.hex || null,
      imageUrl: c.imageUrl || null,
      imageIndex: typeof c.imageIndex === 'number' ? c.imageIndex : null
    };
  });
}

/**
 * Normalizes product sizes into comprehensive objects supporting:
 * 1. Name only (type: 'name')
 * 2. Name with color badge / accent (type: 'color', hex)
 * 3. Name with image thumbnail (type: 'image', imageUrl, imageIndex)
 * Optional image linking flips main gallery image on selection.
 */
export function normalizeProductSizes(availableSizes) {
  if (!Array.isArray(availableSizes) || availableSizes.length === 0) {
    return [];
  }
  return availableSizes.map((s, idx) => {
    if (typeof s === 'string') {
      return {
        id: `size-${idx}-${s}`,
        name: s,
        type: 'name',
        hex: null,
        imageUrl: null,
        imageIndex: null
      };
    }
    const sizeName = s.name || `مقاس ${idx + 1}`;
    const deducedType = s.type || (s.imageUrl ? 'image' : ((s.hex || s.linkedColorName) ? 'color' : 'name'));
    return {
      id: s.id || `size-${idx}-${sizeName}`,
      name: sizeName,
      type: deducedType,
      hex: s.hex || null,
      linkedColorName: s.linkedColorName || null,
      linkedColorBg: s.linkedColorBg || null,
      imageUrl: s.imageUrl || null,
      imageIndex: typeof s.imageIndex === 'number' ? s.imageIndex : null
    };
  });
}

/**
 * Normalizes unlimited product add-on checkbox options ({ id, name, price }).
 * Each option can add a custom price (>= 0) to the product's base price.
 */
export function normalizeProductAddons(addonOptions) {
  if (!Array.isArray(addonOptions) || addonOptions.length === 0) {
    return [];
  }
  return addonOptions
    .map((item, idx) => {
      if (!item || typeof item !== 'object') return null;
      const name = String(item.name || '').trim();
      if (!name) return null;
      const rawPrice = Number(item.price);
      const price = Number.isFinite(rawPrice) && rawPrice > 0
        ? Math.round(rawPrice * 100) / 100
        : 0;
      return {
        id: String(item.id || `addon-${idx}-${name}`),
        name,
        price
      };
    })
    .filter(Boolean);
}

/**
 * Sums the total additional price of selected add-on options.
 */
export function calculateAddonsTotal(selectedAddons) {
  if (!Array.isArray(selectedAddons) || selectedAddons.length === 0) return 0;
  const total = selectedAddons.reduce((sum, item) => {
    const p = Number(item?.price);
    return sum + (Number.isFinite(p) && p > 0 ? p : 0);
  }, 0);
  return Math.round(total * 100) / 100;
}

/**
 * Produces a stable key for comparing selected add-ons across cart items.
 */
export function getSelectedAddonsKey(selectedAddons) {
  if (!Array.isArray(selectedAddons) || selectedAddons.length === 0) return '';
  return selectedAddons
    .map((a) => `${String(a?.id || a?.name || '').trim()}:${Number(a?.price) || 0}`)
    .sort()
    .join('|');
}

/**
 * Formats add-on price cleanly with 2 decimal places when needed or standard display.
 */
export function formatAddonPrice(price) {
  const num = Number(price);
  if (!Number.isFinite(num) || num <= 0) return '0.00';
  return num.toFixed(2);
}

/**
 * Filters products by category ID adhering to store grouping rules.
 */
export function filterProductsByCategory(products, categoryId, { includeOutOfStock = false } = {}) {
  if (!Array.isArray(products)) return [];
  const availableList = includeOutOfStock ? products : products.filter((p) => p && p.inStock !== false);
  if (!categoryId || categoryId === 'all') return availableList;

  return availableList.filter((product) => {
    if (categoryId === 'offers') {
      return Boolean(product.originalPrice && Number(product.originalPrice) > Number(product.price));
    }
    if (categoryId === 'custom-embroidery') {
      return Boolean(
        product.hasCustomName ||
        product.category === 'hospital-sets' ||
        product.category === 'custom-embroidery'
      );
    }
    if (categoryId === 'strollers-cribs') {
      return Boolean(
        product.category === 'strollers-cribs' ||
        product.category === 'moses-baskets'
      );
    }
    if (categoryId === 'play-mats') {
      return Boolean(
        product.category === 'play-mats' ||
        product.category === 'swaddles'
      );
    }
    if (categoryId === 'baby-clothes') {
      return Boolean(
        product.category === 'baby-clothes' ||
        product.category === 'heritage-clothes' ||
        product.category === 'mom-care'
      );
    }
    return product.category === categoryId;
  });
}

/**
 * Core visual sections defined on the home page and category grid.
 */
export const CORE_VISUAL_SECTIONS = [
  {
    id: 'mens-shoes',
    defaultName: 'أحذية وجزمات رجالية',
    defaultImage: '/images/shoes/real-mens-rolang-camel.jpg',
  },
  {
    id: 'womens-shoes',
    defaultName: 'أحذية نسائية وكعب',
    defaultImage: '/images/shoes/real-womens-jimmy-ivory-gold.jpg',
  },
  {
    id: 'sneakers',
    defaultName: 'كوتشات رياضية وكاجوال',
    defaultImage: '/images/shoes/fb-sneakers-skechers-poster.jpg',
  },
  {
    id: 'sandals',
    defaultName: 'صنادل وشباشب فاخرة',
    defaultImage: '/images/shoes/real-sandal-rdt-tan-toe.jpg',
  },
  {
    id: 'boots',
    defaultName: 'بواتي وجزمات المعرض',
    defaultImage: '/images/shoes/fb-showroom-boots-sneakers.jpg',
  },
  {
    id: 'kids-shoes',
    defaultName: 'أحذية أطفال (ولادي وبناتي)',
    defaultImage: '/images/shoes/fb-showroom-triple-offer.jpg',
  },
  {
    id: 'luxury-gift',
    defaultName: 'طقومات وهدايا ونقش خاص',
    defaultImage: '/images/shoes/fb-womens-black-set.jpg',
  }
];
