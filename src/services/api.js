/**
 * Al-Hubaishi Shoes Brands - Centralized Backend API Client
 * Connects frontend state seamlessly with the Express/Node.js backend.
 * Provides real-time synchronization, validation, and transparent offline fallback.
 */

const API_BASE = '/api';
const AUTH_TOKEN_KEY = 'hubaishi_auth_token';
const STANDALONE_USERS_KEY = 'hubaishi_standalone_users_v1';
const STANDALONE_CURRENT_ID_KEY = 'hubaishi_standalone_current_user_id_v1';
const STANDALONE_ORDERS_KEY = 'hubaishi_standalone_orders_v1';
const STANDALONE_REVIEWS_KEY = 'hubaishi_standalone_reviews_v1';
const STANDALONE_TOKEN = 'standalone-demo-token';

function isStandaloneApp() {
  return typeof window !== 'undefined' && window.location.hostname === 'appassets.androidplatform.net';
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function sanitizeStandaloneUser(user) {
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
}

function normalizePhoneDigits(val) {
  return String(val || '').replace(/\D/g, '');
}

export function getAuthToken() {
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAuthToken(token) {
  try {
    if (token) {
      localStorage.setItem(AUTH_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch {}
}

export function clearAuthToken() {
  try {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(STANDALONE_CURRENT_ID_KEY);
  } catch {}
}

/**
 * Generic Fetch Helper with Timeout, Auth Header & Error Handling
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(options.headers || {})
  };
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers
  };

  if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), options.timeout || 12000);
  config.signal = controller.signal;

  try {
    const res = await fetch(url, config);
    clearTimeout(timeoutId);

    const contentType = res.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await res.json() : await res.text();

    if (!res.ok) {
      const errorMsg = (data && data.error) || (data && data.message) || `HTTP error ${res.status}`;
      const err = new Error(errorMsg);
      err.status = res.status;
      err.data = data;
      throw err;
    }

    return data;
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      console.warn(`[API] Request timed out for: ${endpoint}`);
    } else {
      console.warn(`[API] Request failed for ${endpoint}:`, err.message);
    }
    throw err;
  }
}

export const api = {
  // ---------------- Health & Overview ----------------
  async getHealth() {
    return request('/health');
  },

  async getOverview() {
    return request('/overview');
  },

  // ---------------- Products ----------------
  async getProducts(params = {}) {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'all') query.set('category', params.category);
    if (params.search) query.set('search', params.search);
    if (params.inStock !== undefined) query.set('inStock', String(params.inStock));
    const qs = query.toString() ? `?${query.toString()}` : '';
    return request(`/products${qs}`);
  },

  async getProduct(id) {
    return request(`/products/${id}`);
  },

  async createProduct(productData) {
    return request('/products', {
      method: 'POST',
      body: productData
    });
  },

  async updateProduct(id, updates) {
    return request(`/products/${id}`, {
      method: 'PUT',
      body: updates
    });
  },

  async toggleProductStock(id, inStock) {
    return request(`/products/${id}/stock`, {
      method: 'PATCH',
      body: { inStock }
    });
  },

  async deleteProduct(id) {
    return request(`/products/${id}`, {
      method: 'DELETE'
    });
  },

  // ---------------- Categories ----------------
  async getCategories() {
    return request('/categories');
  },

  async createCategory(categoryData) {
    return request('/categories', {
      method: 'POST',
      body: categoryData
    });
  },

  async updateCategory(id, updates) {
    return request(`/categories/${id}`, {
      method: 'PUT',
      body: updates
    });
  },

  async deleteCategory(id) {
    return request(`/categories/${id}`, {
      method: 'DELETE'
    });
  },

  async reorderCategories(orderedIds) {
    return request('/categories/reorder', {
      method: 'PUT',
      body: { orderedIds }
    });
  },

  // ---------------- Orders ----------------
  async getOrders() {
    if (isStandaloneApp()) {
      const uid = localStorage.getItem(STANDALONE_CURRENT_ID_KEY) || '';
      const all = readJsonStorage(STANDALONE_ORDERS_KEY, []);
      return Array.isArray(all) ? all.filter((o) => !uid || o.customerId === uid) : [];
    }
    return request('/orders');
  },

  async getOrder(id) {
    if (isStandaloneApp()) {
      const all = readJsonStorage(STANDALONE_ORDERS_KEY, []);
      return Array.isArray(all) ? all.find((o) => o.id === id) || null : null;
    }
    return request(`/orders/${id}`);
  },

  async createOrder(orderData) {
    if (isStandaloneApp()) {
      const uid = localStorage.getItem(STANDALONE_CURRENT_ID_KEY) || 'guest';
      const saved = {
        ...orderData,
        id: orderData.id || `ORD-${Date.now().toString().slice(-6)}`,
        customerId: orderData.customerId || uid,
        status: orderData.status || 'قيد التجهيز',
        createdAt: orderData.createdAt || new Date().toISOString()
      };
      const all = readJsonStorage(STANDALONE_ORDERS_KEY, []);
      writeJsonStorage(STANDALONE_ORDERS_KEY, [saved, ...(Array.isArray(all) ? all : [])]);
      return saved;
    }
    return request('/orders', {
      method: 'POST',
      body: orderData
    });
  },

  async updateOrderStatus(id, status, extra = {}) {
    return request(`/orders/${id}/status`, {
      method: 'PATCH',
      body: { status, ...extra }
    });
  },

  async archiveOrder(id) {
    return request(`/orders/${id}/archive`, {
      method: 'PATCH'
    });
  },

  // ---------------- Users & Roles ----------------
  async getUsers() {
    return request('/users');
  },

  async getUser(id) {
    return request(`/users/${id}`);
  },

  async createUser(userData) {
    return request('/users', {
      method: 'POST',
      body: userData
    });
  },

  async updateUser(id, updates) {
    return request(`/users/${id}`, {
      method: 'PUT',
      body: updates
    });
  },

  async updateUserPermissions(id, permissions, role) {
    return request(`/users/${id}/permissions`, {
      method: 'PUT',
      body: { permissions, role }
    });
  },

  async deleteUser(id) {
    return request(`/users/${id}`, {
      method: 'DELETE'
    });
  },

  // ---------------- Authentication ----------------
  getAuthToken,
  setAuthToken,
  clearAuthToken,

  async getAuthProviders() {
    return request('/auth/providers');
  },

  async getAdminAuthConfig() {
    return request('/admin/auth-config');
  },

  async updateAdminAuthConfig(config) {
    return request('/admin/auth-config', {
      method: 'PUT',
      body: config
    });
  },

  async testAdminAuthEmail(testEmail) {
    return request('/admin/auth-config/test-email', {
      method: 'POST',
      body: { testEmail }
    });
  },

  async sendEmailOtp(email, hpField = '') {
    return request('/auth/send-otp', {
      method: 'POST',
      body: { email, hp_field: hpField }
    });
  },

  async loginWithGoogle(credential) {
    return request('/auth/google', {
      method: 'POST',
      body: { credential }
    });
  },

  async login(identifier, password) {
    if (isStandaloneApp()) {
      const users = readJsonStorage(STANDALONE_USERS_KEY, []);
      const rawId = String(identifier || '').trim().toLowerCase();
      const phoneId = normalizePhoneDigits(identifier);
      const found = (Array.isArray(users) ? users : []).find((u) => {
        const matchEmail = u.email && u.email.toLowerCase() === rawId;
        const matchPhone = phoneId && normalizePhoneDigits(u.phone) === phoneId;
        return (matchEmail || matchPhone) && u.password === String(password || '');
      });
      if (!found) {
        throw new Error('بيانات الدخول غير صحيحة، تأكد من الرقم/البريد أو أنشئ حساباً جديداً');
      }
      localStorage.setItem(STANDALONE_CURRENT_ID_KEY, found.id);
      return {
        success: true,
        token: STANDALONE_TOKEN,
        user: sanitizeStandaloneUser(found),
        isStaff: false
      };
    }
    return request('/auth/login', {
      method: 'POST',
      body: { identifier, password }
    });
  },

  async forgotPassword(identifier) {
    return request('/auth/forgot-password', {
      method: 'POST',
      body: { identifier }
    });
  },

  async setNewPassword(newPassword, confirmPassword) {
    return request('/auth/set-new-password', {
      method: 'POST',
      body: { newPassword, confirmPassword }
    });
  },

  async register(userData) {
    if (isStandaloneApp()) {
      const users = readJsonStorage(STANDALONE_USERS_KEY, []);
      const list = Array.isArray(users) ? users : [];
      const phoneDigits = normalizePhoneDigits(userData.phone);
      const cleanEmail = String(userData.email || '').trim().toLowerCase();
      const exists = list.some(
        (u) =>
          (phoneDigits && normalizePhoneDigits(u.phone) === phoneDigits) ||
          (cleanEmail && u.email && u.email.toLowerCase() === cleanEmail)
      );
      if (exists) {
        throw new Error('رقم الجوال أو البريد مسجل مسبقاً، يمكنك تسجيل الدخول مباشرة');
      }
      const newUser = {
        id: `USR-${Date.now()}`,
        name: String(userData.name || '').trim(),
        phone: String(userData.phone || '').trim(),
        email: cleanEmail,
        country: userData.country || 'اليمن',
        city: userData.city || 'إب',
        district: String(userData.district || '').trim(),
        address: String(userData.address || '').trim(),
        deliveryNotes: String(userData.deliveryNotes || '').trim(),
        password: String(userData.password || ''),
        role: 'customer',
        createdAt: new Date().toISOString()
      };
      writeJsonStorage(STANDALONE_USERS_KEY, [newUser, ...list]);
      localStorage.setItem(STANDALONE_CURRENT_ID_KEY, newUser.id);
      return {
        success: true,
        token: STANDALONE_TOKEN,
        user: sanitizeStandaloneUser(newUser),
        isStaff: false
      };
    }
    return request('/auth/register', {
      method: 'POST',
      body: userData
    });
  },

  async getMe() {
    if (isStandaloneApp()) {
      const uid = localStorage.getItem(STANDALONE_CURRENT_ID_KEY);
      const users = readJsonStorage(STANDALONE_USERS_KEY, []);
      const found = uid && Array.isArray(users) ? users.find((u) => u.id === uid) : null;
      if (!found || getAuthToken() !== STANDALONE_TOKEN) {
        const err = new Error('Unauthorized');
        err.status = 401;
        throw err;
      }
      return { user: sanitizeStandaloneUser(found), isStaff: false };
    }
    return request('/auth/me');
  },

  async updateProfile(profileData) {
    if (isStandaloneApp()) {
      const uid = localStorage.getItem(STANDALONE_CURRENT_ID_KEY);
      const users = readJsonStorage(STANDALONE_USERS_KEY, []);
      let updatedUser = null;
      const next = (Array.isArray(users) ? users : []).map((u) => {
        if (u.id !== uid) return u;
        updatedUser = { ...u, ...profileData, role: 'customer' };
        return updatedUser;
      });
      if (!updatedUser) {
        throw new Error('يرجى تسجيل الدخول أولاً');
      }
      writeJsonStorage(STANDALONE_USERS_KEY, next);
      return { success: true, user: sanitizeStandaloneUser(updatedUser) };
    }
    return request('/auth/profile', {
      method: 'PUT',
      body: profileData
    });
  },

  // ---------------- Settings ----------------
  async getSettings() {
    return request('/settings');
  },

  async updateSettings(settingsData) {
    return request('/settings', {
      method: 'PUT',
      body: settingsData
    });
  },

  // ---------------- Reviews & Ratings ----------------
  async getReviews(params = {}) {
    const query = new URLSearchParams();
    if (params.productId) query.set('productId', String(params.productId));
    if (params.status && params.status !== 'all') query.set('status', params.status);
    if (params.isVisible !== undefined && params.isVisible !== null && params.isVisible !== '') {
      query.set('isVisible', String(params.isVisible));
    }
    if (params.search) query.set('search', params.search);
    const qs = query.toString() ? `?${query.toString()}` : '';
    const baseReviews = await request(`/reviews${qs}`);
    if (isStandaloneApp() && Array.isArray(baseReviews)) {
      const localReviews = readJsonStorage(STANDALONE_REVIEWS_KEY, []);
      if (Array.isArray(localReviews) && localReviews.length > 0) {
        const seen = new Set(localReviews.map((r) => r.id));
        return [...localReviews, ...baseReviews.filter((r) => !seen.has(r.id))];
      }
    }
    return baseReviews;
  },

  async createReview(reviewData) {
    if (isStandaloneApp()) {
      const saved = {
        ...reviewData,
        id: reviewData.id || `REV-${Date.now()}`,
        createdAt: reviewData.createdAt || new Date().toISOString(),
        isVisible: true,
        status: 'approved'
      };
      const localReviews = readJsonStorage(STANDALONE_REVIEWS_KEY, []);
      writeJsonStorage(STANDALONE_REVIEWS_KEY, [saved, ...(Array.isArray(localReviews) ? localReviews : [])]);
      return saved;
    }
    return request('/reviews', {
      method: 'POST',
      body: reviewData
    });
  },

  async toggleReviewVisibility(id, isVisible) {
    return request(`/reviews/${id}/visibility`, {
      method: 'PATCH',
      body: { isVisible }
    });
  },

  async updateReviewStatus(id, status) {
    return request(`/reviews/${id}/status`, {
      method: 'PATCH',
      body: { status }
    });
  },

  async deleteReview(id) {
    return request(`/reviews/${id}`, {
      method: 'DELETE'
    });
  }
};

export default api;

