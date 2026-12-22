import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { promisify } from 'util';
import { fileURLToPath } from 'url';
import { DEFAULT_THEME_COLORS } from '../src/utils/themeColors.js';
import { initialProducts, initialCategories } from '../src/data/mockProducts.js';
import {
  normalizePhoneDigits as sharedNormalizePhoneDigits,
  normalizeOrderStatus,
  isOrderArchived
} from '../src/utils/orderStatuses.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'data', 'store_db.json');

const scryptAsync = promisify(crypto.scrypt);

/**
 * Hash a plain password using scrypt with a random 16-byte salt.
 */
export function hashPassword(plainPassword) {
  const clean = String(plainPassword || '');
  if (!clean) return '';
  if (clean.startsWith('scrypt:')) return clean;
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(clean, salt, 64).toString('hex');
  return `scrypt:${salt}:${derivedKey}`;
}

/**
 * Non-blocking async scrypt hash for high-concurrency request paths.
 */
export async function hashPasswordAsync(plainPassword) {
  const clean = String(plainPassword || '');
  if (!clean) return '';
  if (clean.startsWith('scrypt:')) return clean;
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = (await scryptAsync(clean, salt, 64)).toString('hex');
  return `scrypt:${salt}:${derivedKey}`;
}

/**
 * Verify a candidate password against stored hash (sync).
 */
export function verifyPassword(plainPassword, storedPassword) {
  if (!plainPassword || !storedPassword) return false;
  const candidate = String(plainPassword);
  const stored = String(storedPassword);

  if (stored.startsWith('scrypt:')) {
    const parts = stored.split(':');
    if (parts.length !== 3) return false;
    const [, salt, hashHex] = parts;
    try {
      const expected = Buffer.from(hashHex, 'hex');
      const actual = crypto.scryptSync(candidate, salt, 64);
      if (expected.length !== actual.length) return false;
      return crypto.timingSafeEqual(expected, actual);
    } catch {
      return false;
    }
  }

  return false;
}

/**
 * Non-blocking async password verification so concurrent logins do not block the Event Loop.
 */
export async function verifyPasswordAsync(plainPassword, storedPassword) {
  if (!plainPassword || !storedPassword) return false;
  const candidate = String(plainPassword);
  const stored = String(storedPassword);

  if (stored.startsWith('scrypt:')) {
    const parts = stored.split(':');
    if (parts.length !== 3) return false;
    const [, salt, hashHex] = parts;
    try {
      const expected = Buffer.from(hashHex, 'hex');
      const actual = await scryptAsync(candidate, salt, 64);
      if (expected.length !== actual.length) return false;
      return crypto.timingSafeEqual(expected, actual);
    } catch {
      return false;
    }
  }

  return false;
}

/**
 * Strip sensitive fields before returning any user object over API/SSE.
 */
export function sanitizeUser(user) {
  if (!user || typeof user !== 'object') return null;
  const {
    password,
    resetTempPasswordHash,
    resetTempPasswordExpiresAt,
    resetTempPasswordAttempts,
    ...safeUser
  } = user;
  return safeUser;
}

/**
 * Normalize Saudi / international phone numbers to digits for exact comparison.
 */
export const normalizePhoneDigits = sharedNormalizePhoneDigits;

function buildDefaultUsers() {
  const envPass = String(process.env.ADMIN_INITIAL_PASSWORD || '').trim();
  const bootstrapPassword = envPass.length >= 8
    ? envPass
    : crypto.randomBytes(12).toString('base64url');
  if (envPass.length < 8) {
    console.warn('[DB] Initialized fresh database. Bootstrap admin account created (set ADMIN_INITIAL_PASSWORD in .env or use password reset via SMTP).');
  }
  return [
    {
      id: 'USR-ADMIN',
      name: 'مدير المتجر العام',
      email: String(process.env.ADMIN_INITIAL_EMAIL || 'msaawadi2016@gmail.com').trim().toLowerCase(),
      phone: String(process.env.ADMIN_INITIAL_PHONE || '0550000000').trim(),
      city: 'الرياض',
      address: 'حي النرجس، شارع عثمان بن عفان',
      password: hashPassword(bootstrapPassword),
      tokenVersion: 1,
      role: 'admin',
      createdAt: new Date().toISOString().slice(0, 10),
      permissions: {
        categoriesMode: 'all',
        allowedCategories: [],
        canAddProduct: true,
        canEditProduct: true,
        canDeleteProduct: true,
        canEditPrice: true,
        canToggleStock: true,
        canToggleCustomName: true,
        canAddCategory: true,
        canEditCategory: true,
        canDeleteCategory: true,
        canManageOrders: true,
        canManageSettings: true,
        canManageUsers: true
      }
    }
  ];
}

const DEFAULT_SETTINGS = {
  storeName: 'الحبيشي لماركات الأحذية',
  storeSubtitle: 'Al-Hubaishi Shoes Brands',
  storeSlogan: 'راحة الأجسام تبدأ من الأقدام · أناقة تُختار ولا تُقلَّد',
  storeDescription: 'الحبيشي لماركات الأحذية العالمية (إب - شارع العدين جوار مركز النمر التجاري) — تحطيم الأسعار حتى 50% وعرض الثلاثية: اشتري قطعتين والثالثة هدية مجاناً! أحذية وجزمات رجالية POOLOO وRolang، كعوب زارا وجيمي شو ومانجو وطقومات كريسبيلا، صنادل R.D.T وكلاركس، كوتشات سكيتشرز وأحذية أطفال ولادي وبناتي مع توصيل لجميع المحافظات.',
  whatsappNumber: '967777711082',
  displayPhoneNumber: '+967 777 711 082',
  contactEmail: 'abomohmdabrahim7727@gmail.com',
  storeLocation: 'إب - شارع العدين الرئيسي، جوار مركز النمر التجاري',
  instagramUrl: 'https://www.instagram.com/alhobishishoes?gwpx=c3V2MzUxcGF2MnA=',
  tiktokUrl: 'https://www.tiktok.com/@alhobishishoes?_r=1&_t=ZS-9BsN3zw3BZw',
  snapchatUrl: '',
  facebookUrl: 'https://www.facebook.com/hobishishoes/',
  facebookWomensUrl: 'https://www.facebook.com/share/1KxwRFN466/',
  telegramUrl: 'https://t.me/ALhobishi',
  footerTrustBadgeText: 'ضمان سنة على سكيتشرز الأصلي واستبدال سهل خلال 7 أيام · فرع إب: شارع العدين جوار مركز النمر التجاري',
  showFooterPaymentMethods: true,
  brandColor: '#B45309',
  brandColorHover: '#92400E',
  ...DEFAULT_THEME_COLORS,
  logoUrl: '/logo.png',
  announcementText: '🔥 تحطيم الأسعار حتى 50% | عرض الثلاثية: اشتري قطعتين والثالثة مجاناً · توصيل لكل المحافظات | كود GOLD20',
  couponCode: 'GOLD20',
  couponDiscountPercent: 20,
  shippingFee: 1000,
  standardShippingFee: 1000,
  freeShippingThreshold: 25000,
  autoShippingEnabled: false,
  enableCustomNameEmbroidery: true,
  taxRatePercent: 0,
  testimonialsSubtitle: 'أكثر من 2500+ عميل يثقون بجودة وأصالة ماركات الحبيشي للأحذية',
  coupons: [
    {
      id: 'CPN-GOLD20',
      code: 'GOLD20',
      type: 'percentage',
      discountPercent: 20,
      fixedAmount: 0,
      freeShipping: false,
      minOrder: 10000,
      maxDiscount: 5000,
      usageLimit: 0,
      usageCount: 0,
      expiresAt: '',
      firstOrderOnly: false,
      description: 'خصم ذهبي 20% للطلبات من 10,000 ر.ي',
      isActive: true
    }
  ]
};

export const DEFAULT_REVIEWS = [
  {
    id: 'REV-101',
    productId: 1,
    productName: 'لوفر POOLOO رجالي جلد طبيعي بنعل مساج مريح - بني داكن',
    customerName: 'معاذ الحميري',
    customerEmail: 'moath.alhemyari@gmail.com',
    customerPhone: '775998877',
    rating: 5,
    comment: 'ما شاء الله تبارك الله، جلد POOLOO طبيعي ومريح جداً في اللبس، والسعر بالريال اليمني مناسب جداً مع التغليف الذهبي الفاخر.',
    createdAt: '2026-11-26T14:20:00Z',
    isVisible: true,
    status: 'approved'
  },
  {
    id: 'REV-102',
    productId: 9,
    productName: 'كعب Jimmy Choo سهرة دانتيل ومقدمة ذهبية - 5 ألوان من فيسبوك',
    customerName: 'أروى الأصبحي',
    customerEmail: 'arwa.alasbahi@gmail.com',
    customerPhone: '773123489',
    rating: 5,
    comment: 'الكعب العاجي الذهبي فخم جداً وثابت ومريح مقارنة بالكعوب الأخرى، وصلني في تعز خلال يومين مع تغليف أنيق جداً.',
    createdAt: '2026-11-26T18:45:00Z',
    isVisible: true,
    status: 'approved'
  },
  {
    id: 'REV-103',
    productId: 15,
    productName: 'كوتش SKECHERS Air-Cooled الأصلي (ضمان سنة) — رمادي وكحلي بالـفيديو',
    customerName: 'طارق السقاف',
    customerEmail: 'tareq.alsaggaf@gmail.com',
    customerPhone: '770554433',
    rating: 5,
    comment: 'سكيتشرز Air-Cooled أصلي ومريح جداً للمشي بسعر 12,000 ر.ي، وصلتنا إلى عدن بنفس مواصفات فيديو صفحة فيسبوك.',
    createdAt: '2026-11-27T10:15:00Z',
    isVisible: true,
    status: 'approved'
  },
  {
    id: 'REV-104',
    productId: 18,
    productName: 'صندل R.D.T رجالي طبي جلد طبيعي بإصبعي مريح - جملي دافئ',
    customerName: 'وضاح الهمداني',
    customerEmail: 'waddah.alhamdani@gmail.com',
    customerPhone: '775119922',
    rating: 5,
    comment: 'صندل R.D.T طبي ومريح مع الثوب، جودة الجلد والخياطة عالية والمقاس مضبوط 100%، وصلنا إلى حضرموت بحالة ممتازة.',
    createdAt: '2026-11-27T11:30:00Z',
    isVisible: true,
    status: 'approved'
  },
  {
    id: 'REV-105',
    productId: 26,
    productName: 'طقم MANGO + Chrisbella الملكي (كعب دانتيل + شنطة منقوشة) - أسود',
    customerName: 'بلقيس المقطري',
    customerEmail: 'balqis.almaqtari@gmail.com',
    customerPhone: '775887711',
    rating: 5,
    comment: 'طقم الكعب الأسود مع الشنطة راقٍ جداً، التغليف الذهبي ونقش الاسم هدية متكاملة وتعامل متجر الحبيشي قمة في الرقي.',
    createdAt: '2026-11-28T16:10:00Z',
    isVisible: true,
    status: 'approved'
  },
  {
    id: 'REV-106',
    productId: 26,
    productName: 'كوتشي أطفال رياضي قماش مرن ونعل آمن مانع للانزلاق - أبيض كلاسيكي',
    customerName: 'شذى العولقي',
    customerEmail: 'shatha.alaulaqi@gmail.com',
    customerPhone: '775998876',
    rating: 5,
    comment: 'أخذته لولدي ومريح جداً في المدرسة واللعب ونعله مانع للانزلاق وسعره ممتاز، شكراً لمتجر الحبيشي لماركات الأحذية.',
    createdAt: '2026-11-29T12:00:00Z',
    isVisible: true,
    status: 'approved'
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'ORD-17955701',
    customer: {
      name: 'هيثم الحبيشي',
      phone: '775123456',
      email: 'haitham@gmail.com',
      city: 'صنعاء',
      address: 'شارع حدة، جولة الرويشان'
    },
    items: [
      {
        id: 1,
        name: 'جزمة أوكسفورد رجالية رسمية جلد طبيعي إيطالي - أسود ملكي',
        price: 18500,
        quantity: 1,
        selectedColor: 'أسود ملكي',
        selectedSize: '42',
        hasCustomName: true,
        customBabyName: 'أبو معاذ',
        threadColor: 'ذهبي ملكي'
      }
    ],
    subtotal: 18500,
    discountAmount: 3700,
    shippingFee: 0,
    total: 14800,
    paymentMethod: 'cash_on_delivery',
    status: 'processing',
    createdAt: '2026-11-24T18:30:00Z',
    notes: 'تغليف هدية فاخر مع كرت إهداء'
  }
];

function getInitialDb() {
  return {
    products: initialProducts,
    categories: initialCategories,
    users: buildDefaultUsers(),
    orders: DEFAULT_ORDERS,
    reviews: DEFAULT_REVIEWS,
    settings: DEFAULT_SETTINGS,
    meta: {
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: '1.0.0'
    }
  };
}

let cachedDb = null;
let saveDebounceTimer = null;

export function loadDb() {
  if (cachedDb) return cachedDb;

  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      cachedDb = JSON.parse(raw);
      // Validate structure
      if (!cachedDb.products || !cachedDb.categories || !cachedDb.users) {
        throw new Error('Corrupted db structure, restoring defaults');
      }
      if (!cachedDb.reviews || !Array.isArray(cachedDb.reviews)) {
        cachedDb.reviews = DEFAULT_REVIEWS;
        saveDbImmediate(cachedDb);
      }
      return cachedDb;
    }
  } catch (err) {
    console.warn('[DB] Error loading database file, initializing defaults:', err.message);
  }

  cachedDb = getInitialDb();
  saveDbImmediate(cachedDb);
  return cachedDb;
}

export function saveDbImmediate(data) {
  try {
    data.meta = {
      ...(data.meta || {}),
      updatedAt: new Date().toISOString()
    };
    cachedDb = data;
    const tempFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempFile, DB_FILE);
    return true;
  } catch (err) {
    console.error('[DB] Failed to save database file:', err.message);
    return false;
  }
}

export function saveDb(data) {
  cachedDb = data;
  if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
  saveDebounceTimer = setTimeout(() => {
    saveDebounceTimer = null;
    saveDbImmediate(data);
  }, 300);
}

export function flushPendingSave() {
  if (saveDebounceTimer && cachedDb) {
    clearTimeout(saveDebounceTimer);
    saveDebounceTimer = null;
    saveDbImmediate(cachedDb);
  }
}

// ---------------- PRODUCTS ----------------
export function getProducts(filters = {}) {
  const db = loadDb();
  let list = db.products || [];

  if (filters.category && filters.category !== 'all') {
    list = list.filter(p => p.category === filters.category);
  }
  if (filters.search) {
    const q = filters.search.trim().toLowerCase();
    list = list.filter(p => 
      (p.name && p.name.toLowerCase().includes(q)) || 
      (p.description && p.description.toLowerCase().includes(q)) ||
      (Array.isArray(p.tags) && p.tags.some(t => t.toLowerCase().includes(q)))
    );
  }
  if (filters.inStock !== undefined) {
    const isStock = filters.inStock === 'true' || filters.inStock === true;
    list = list.filter(p => Boolean(p.inStock) === isStock);
  }
  return list;
}

export function getProductById(id) {
  const db = loadDb();
  const numId = Number(id);
  return db.products.find(p => p.id === id || p.id === numId) || null;
}

export function addProduct(prodData) {
  const db = loadDb();
  const maxId = db.products.reduce((max, p) => Math.max(max, typeof p.id === 'number' ? p.id : 0), 0);
  const newProduct = {
    ...prodData,
    id: prodData.id || (maxId + 1),
    rating: prodData.rating || 5.0,
    reviewsCount: prodData.reviewsCount || 0,
    inStock: prodData.inStock !== undefined ? Boolean(prodData.inStock) : true,
    createdAt: new Date().toISOString()
  };
  db.products = [newProduct, ...db.products];
  saveDb(db);
  return newProduct;
}

export function updateProduct(id, updates) {
  const db = loadDb();
  const numId = Number(id);
  const index = db.products.findIndex(p => p.id === id || p.id === numId);
  if (index === -1) return null;

  db.products[index] = {
    ...db.products[index],
    ...updates,
    id: db.products[index].id, // preserve id
    updatedAt: new Date().toISOString()
  };
  saveDb(db);
  return db.products[index];
}

export function deleteProduct(id) {
  const db = loadDb();
  const numId = Number(id);
  const initialLen = db.products.length;
  db.products = db.products.filter(p => p.id !== id && p.id !== numId);
  if (db.products.length !== initialLen) {
    saveDb(db);
    return true;
  }
  return false;
}

// ---------------- CATEGORIES ----------------
export function getCategories() {
  const db = loadDb();
  return db.categories || [];
}

export function addCategory(catData) {
  const db = loadDb();
  const newCat = {
    ...catData,
    id: catData.id || `cat-${Date.now()}`
  };
  db.categories = [...db.categories, newCat];
  saveDb(db);
  return newCat;
}

export function updateCategory(id, updates) {
  const db = loadDb();
  const index = db.categories.findIndex(c => c.id === id);
  if (index === -1) return null;

  db.categories[index] = {
    ...db.categories[index],
    ...updates,
    id: db.categories[index].id
  };
  saveDb(db);
  return db.categories[index];
}

export function deleteCategory(id) {
  const db = loadDb();
  if (id === 'all') return false;
  const initialLen = db.categories.length;
  db.categories = db.categories.filter(c => c.id !== id);
  if (db.categories.length !== initialLen) {
    saveDb(db);
    return true;
  }
  return false;
}

export function reorderCategories(orderedIds) {
  const db = loadDb();
  if (!Array.isArray(orderedIds) || orderedIds.length === 0) return db.categories;

  const allCat = db.categories.find(c => c && c.id === 'all');
  const others = db.categories.filter(c => c && c.id !== 'all');
  const byId = new Map(others.map(c => [c.id, c]));

  const reordered = [];
  const seen = new Set();
  for (const id of orderedIds) {
    if (id && id !== 'all' && byId.has(id) && !seen.has(id)) {
      reordered.push(byId.get(id));
      seen.add(id);
    }
  }
  for (const cat of others) {
    if (!seen.has(cat.id)) reordered.push(cat);
  }

  db.categories = allCat ? [allCat, ...reordered] : reordered;
  saveDb(db);
  return db.categories;
}

// ---------------- ORDERS ----------------
function formatOrderRecord(order) {
  if (!order || typeof order !== 'object') return order;
  const normalizedStatus = normalizeOrderStatus(order.status);
  const archived = isOrderArchived({ ...order, status: normalizedStatus });
  return {
    ...order,
    status: normalizedStatus,
    isArchived: archived
  };
}

export function getOrders() {
  const db = loadDb();
  return (db.orders || []).map(formatOrderRecord);
}

export function getOrderById(id) {
  const db = loadDb();
  const found = (db.orders || []).find(o => o.id === id) || null;
  return found ? formatOrderRecord(found) : null;
}

export function addOrder(orderData) {
  const db = loadDb();
  const orderId = orderData.id || `ORD-${Date.now().toString().slice(-6)}`;
  const normalizedStatus = normalizeOrderStatus(orderData.status || 'قيد الانتظار');
  const newOrder = {
    ...orderData,
    id: orderId,
    status: normalizedStatus,
    isArchived: isOrderArchived({ ...orderData, status: normalizedStatus }),
    createdAt: orderData.createdAt || new Date().toISOString()
  };
  db.orders = [newOrder, ...(db.orders || [])];
  saveDbImmediate(db);
  return formatOrderRecord(newOrder);
}

export function updateOrderStatus(id, status, extra = {}) {
  const db = loadDb();
  const index = (db.orders || []).findIndex(o => o.id === id);
  if (index === -1) return null;

  const current = db.orders[index];
  const nowIso = new Date().toISOString();
  const normalizedStatus = status !== undefined && status !== null && String(status).trim()
    ? normalizeOrderStatus(status)
    : undefined;

  const nextOrder = {
    ...current,
    updatedAt: nowIso
  };

  if (extra.archive === true || normalizedStatus === 'منتهية') {
    nextOrder.status = 'منتهية';
    nextOrder.isArchived = true;
    nextOrder.archivedAt = current.archivedAt || nowIso;
    nextOrder.completedAt = current.completedAt || nowIso;
  } else if (normalizedStatus !== undefined) {
    nextOrder.status = normalizedStatus;
    nextOrder.isArchived = false;
    delete nextOrder.archivedAt;
  }

  if (extra.shippingCost !== undefined && extra.shippingCost !== null && !Number.isNaN(Number(extra.shippingCost))) {
    const cleanShip = Math.max(0, Math.round(Number(extra.shippingCost)));
    const sub = Math.max(0, Number(current.subtotal ?? current.total) || 0);
    const disc = Math.max(0, Number(current.discountAmount) || 0);
    nextOrder.shippingCost = cleanShip;
    nextOrder.shippingApprovedByAdmin = true;
    nextOrder.shippingPendingApproval = false;
    nextOrder.total = Math.max(0, sub - disc + cleanShip);
  } else if (extra.approveShipping) {
    nextOrder.shippingApprovedByAdmin = true;
    nextOrder.shippingPendingApproval = false;
  }

  db.orders[index] = nextOrder;
  saveDbImmediate(db);
  return formatOrderRecord(db.orders[index]);
}

export function archiveOrder(id) {
  return updateOrderStatus(id, 'منتهية', { archive: true });
}

export function deleteOrder() {
  // Orders are permanently preserved and never deleted (archive instead).
  return false;
}

// ---------------- USERS & RBAC ----------------
export function getUsers({ includeSecrets = false } = {}) {
  const db = loadDb();
  const list = db.users || [];
  return includeSecrets ? list : list.map(sanitizeUser);
}

export function getUserById(id, { includeSecrets = false } = {}) {
  const db = loadDb();
  const found = db.users.find(u => u.id === id) || null;
  if (!found) return null;
  return includeSecrets ? found : sanitizeUser(found);
}

/**
 * Internal auth lookup (includes password hash ONLY for server-side login verification).
 * Requires exact email or exact normalized phone (>= 8 digits).
 */
export function findAuthUserByIdentifier(identifier) {
  const db = loadDb();
  const cleanId = String(identifier || '').trim().toLowerCase();
  if (!cleanId) return null;

  // Check if input looks like email vs phone
  const looksLikeEmail = cleanId.includes('@');
  const normInputPhone = !looksLikeEmail ? normalizePhoneDigits(cleanId) : '';

  return db.users.find(u => {
    if (!u) return false;
    const uEmail = (u.email || '').trim().toLowerCase();
    if (uEmail && uEmail === cleanId) return true;

    if (normInputPhone && normInputPhone.length >= 8) {
      const uPhone = normalizePhoneDigits(u.phone);
      if (uPhone && uPhone === normInputPhone) return true;
    }
    return false;
  }) || null;
}

export function findUserByIdentifier(identifier) {
  const found = findAuthUserByIdentifier(identifier);
  return found ? sanitizeUser(found) : null;
}

/**
 * Check if another user (excluding excludeUserId) already owns the given email or phone.
 */
export function findConflictingUser({ email = '', phone = '', excludeUserId = null } = {}) {
  const db = loadDb();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const normPhone = phone ? normalizePhoneDigits(phone) : '';

  for (const u of db.users || []) {
    if (!u || (excludeUserId && u.id === excludeUserId)) continue;
    if (cleanEmail) {
      const uEmail = String(u.email || '').trim().toLowerCase();
      if (uEmail && uEmail === cleanEmail) {
        return { field: 'email', user: sanitizeUser(u) };
      }
    }
    if (normPhone && normPhone.length >= 7) {
      const uPhone = normalizePhoneDigits(u.phone);
      if (uPhone && uPhone === normPhone) {
        return { field: 'phone', user: sanitizeUser(u) };
      }
    }
  }
  return null;
}

export function addUser(userData) {
  const db = loadDb();
  const rawPassword = userData.password ? String(userData.password).trim() : '';
  const newUser = {
    ...userData,
    id: userData.id || `USR-${Date.now()}`,
    password: rawPassword ? hashPassword(rawPassword) : '',
    tokenVersion: Number(userData.tokenVersion) || 1,
    createdAt: userData.createdAt || new Date().toLocaleDateString('ar-SA')
  };
  db.users = [newUser, ...db.users];
  saveDb(db);
  return sanitizeUser(newUser);
}

export function updateUser(id, updates) {
  const db = loadDb();
  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) return null;

  const existing = db.users[index];
  const nextUpdates = { ...updates };
  let shouldBumpTokenVersion = false;

  // Hash new password if supplied; preserve existing password if blank/omitted
  if (nextUpdates.password !== undefined) {
    const trimmedPass = String(nextUpdates.password || '').trim();
    if (trimmedPass) {
      nextUpdates.password = hashPassword(trimmedPass);
      shouldBumpTokenVersion = true;
    } else {
      delete nextUpdates.password;
    }
  }

  if (nextUpdates.role !== undefined && nextUpdates.role !== existing.role) {
    shouldBumpTokenVersion = true;
  }

  if (shouldBumpTokenVersion) {
    nextUpdates.tokenVersion = (Number(existing.tokenVersion) || 1) + 1;
  }

  db.users[index] = {
    ...existing,
    ...nextUpdates,
    id: existing.id // preserve id
  };
  saveDb(db);
  return sanitizeUser(db.users[index]);
}

export function upgradeUserPasswordHash(id, plainPassword) {
  const db = loadDb();
  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) return;
  if (!String(db.users[index].password || '').startsWith('scrypt:')) {
    db.users[index].password = hashPassword(plainPassword);
    saveDb(db);
  }
}

export function setUserTempResetPassword(id, plainTempPassword, expiresAt) {
  const db = loadDb();
  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) return false;
  db.users[index].resetTempPasswordHash = hashPassword(plainTempPassword);
  db.users[index].resetTempPasswordExpiresAt = expiresAt;
  db.users[index].resetTempPasswordAttempts = 0;
  saveDb(db);
  return true;
}

export function clearUserTempResetPassword(id, markMustChange = false) {
  const db = loadDb();
  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) return null;
  delete db.users[index].resetTempPasswordHash;
  delete db.users[index].resetTempPasswordExpiresAt;
  delete db.users[index].resetTempPasswordAttempts;
  if (markMustChange) {
    db.users[index].mustChangePassword = true;
    db.users[index].tokenVersion = (Number(db.users[index].tokenVersion) || 1) + 1;
  }
  saveDb(db);
  return sanitizeUser(db.users[index]);
}

export function incrementUserTempResetAttempts(id) {
  const db = loadDb();
  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) return;
  const next = (Number(db.users[index].resetTempPasswordAttempts) || 0) + 1;
  if (next >= 5) {
    delete db.users[index].resetTempPasswordHash;
    delete db.users[index].resetTempPasswordExpiresAt;
    delete db.users[index].resetTempPasswordAttempts;
  } else {
    db.users[index].resetTempPasswordAttempts = next;
  }
  saveDb(db);
}

export function completePasswordReset(id, plainNewPassword) {
  const db = loadDb();
  const index = db.users.findIndex(u => u.id === id);
  if (index === -1) return null;
  db.users[index].password = hashPassword(String(plainNewPassword || '').trim());
  db.users[index].mustChangePassword = false;
  db.users[index].tokenVersion = (Number(db.users[index].tokenVersion) || 1) + 1;
  delete db.users[index].resetTempPasswordHash;
  delete db.users[index].resetTempPasswordExpiresAt;
  delete db.users[index].resetTempPasswordAttempts;
  saveDb(db);
  return sanitizeUser(db.users[index]);
}

export function deleteUser(id) {
  const db = loadDb();
  const user = db.users.find(u => u.id === id);
  if (user && user.role === 'admin' && db.users.filter(u => u.role === 'admin').length <= 1) {
    throw new Error('لا يمكن حذف حساب المدير العام الأساسي!');
  }
  const initialLen = db.users.length;
  db.users = db.users.filter(u => u.id !== id);
  if (db.users.length !== initialLen) {
    saveDb(db);
    return true;
  }
  return false;
}

// ---------------- SETTINGS ----------------
export function getSettings() {
  const db = loadDb();
  return {
    ...DEFAULT_SETTINGS,
    ...(db.settings || {})
  };
}

export function updateSettings(updates) {
  const db = loadDb();
  db.settings = {
    ...DEFAULT_SETTINGS,
    ...(db.settings || {}),
    ...updates
  };
  saveDb(db);
  return db.settings;
}

// ---------------- REVIEWS & RATINGS ----------------
export function getReviews(filters = {}) {
  const db = loadDb();
  let list = db.reviews || [];

  if (filters.productId) {
    list = list.filter(r => String(r.productId) === String(filters.productId));
  }
  if (filters.status && filters.status !== 'all') {
    list = list.filter(r => r.status === filters.status);
  }
  if (filters.isVisible !== undefined && filters.isVisible !== null && filters.isVisible !== '') {
    const visibleBool = String(filters.isVisible) === 'true';
    list = list.filter(r => Boolean(r.isVisible) === visibleBool);
  }
  if (filters.search) {
    const q = filters.search.trim().toLowerCase();
    list = list.filter(r =>
      (r.customerName && r.customerName.toLowerCase().includes(q)) ||
      (r.customerEmail && r.customerEmail.toLowerCase().includes(q)) ||
      (r.customerPhone && String(r.customerPhone).includes(q)) ||
      (r.productName && r.productName.toLowerCase().includes(q)) ||
      (r.comment && r.comment.toLowerCase().includes(q))
    );
  }

  return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function getReviewById(id) {
  const db = loadDb();
  return (db.reviews || []).find(r => r.id === id) || null;
}

export function addReview(reviewData) {
  const db = loadDb();
  if (!db.reviews) db.reviews = [];

  const newReview = {
    id: reviewData.id || `REV-${Date.now()}`,
    productId: reviewData.productId || null,
    productName: reviewData.productName || 'منتج عام',
    productImage: reviewData.productImage || '',
    customerName: reviewData.customerName || 'عميل المتجر',
    customerEmail: reviewData.customerEmail || '',
    customerPhone: reviewData.customerPhone || '',
    rating: Math.min(5, Math.max(1, Number(reviewData.rating) || 5)),
    comment: reviewData.comment || '',
    createdAt: reviewData.createdAt || new Date().toISOString(),
    // New reviews are hidden & pending by default for admin approval!
    isVisible: reviewData.isVisible !== undefined ? Boolean(reviewData.isVisible) : false,
    status: reviewData.status || (reviewData.isVisible ? 'approved' : 'pending')
  };

  db.reviews = [newReview, ...db.reviews];
  saveDb(db);
  return newReview;
}

export function updateReviewVisibility(id, isVisible) {
  const db = loadDb();
  if (!db.reviews) db.reviews = [];
  const index = db.reviews.findIndex(r => r.id === id);
  if (index === -1) return null;

  const visibleBool = Boolean(isVisible);
  db.reviews[index] = {
    ...db.reviews[index],
    isVisible: visibleBool,
    status: visibleBool ? 'approved' : 'hidden',
    updatedAt: new Date().toISOString()
  };
  saveDb(db);
  return db.reviews[index];
}

export function updateReviewStatus(id, status) {
  const db = loadDb();
  if (!db.reviews) db.reviews = [];
  const index = db.reviews.findIndex(r => r.id === id);
  if (index === -1) return null;

  db.reviews[index] = {
    ...db.reviews[index],
    status,
    isVisible: status === 'approved',
    updatedAt: new Date().toISOString()
  };
  saveDb(db);
  return db.reviews[index];
}

export function deleteReview(id) {
  const db = loadDb();
  if (!db.reviews) return false;
  const initialLen = db.reviews.length;
  db.reviews = db.reviews.filter(r => r.id !== id);
  if (db.reviews.length !== initialLen) {
    saveDb(db);
    return true;
  }
  return false;
}


