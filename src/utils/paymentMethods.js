export const MAX_PAYMENT_FIELDS = 20;
export const MAX_PAYMENT_METHODS = 30;

export const PAYMENT_FIELD_TYPES = [
  { value: 'readonly', label: 'للقراءة فقط (عرض ثابت مثل رقم الحساب أو رقم المحفظة)' },
  { value: 'text', label: 'للقراءة والكتابة (يدخلها العميل مثل الرقم المرجعي)' },
  { value: 'image', label: 'إرفاق صورة (مثل صورة إشعار التحويل)' }
];

export const PAYMENT_METHODS_CATALOG = [
  {
    id: 'cod',
    label: 'الدفع عند الاستلام',
    badge: 'عند الاستلام',
    defaultEnabled: true,
    activeClass: 'border-emerald-500 bg-emerald-50/60 shadow-xs'
  },
  {
    id: 'jaib',
    label: 'جيب',
    badge: 'محفظة جيب',
    defaultEnabled: true,
    activeClass: 'border-red-500 bg-red-50/50 shadow-xs'
  },
  {
    id: 'jawali',
    label: 'جوالي',
    badge: 'محفظة جوالي',
    defaultEnabled: true,
    activeClass: 'border-emerald-600 bg-emerald-50/50 shadow-xs'
  },
  {
    id: 'kuraimi',
    label: 'الكريمي جوال',
    badge: 'بنك الكريمي',
    defaultEnabled: true,
    activeClass: 'border-blue-800 bg-blue-50/50 shadow-xs'
  },
  {
    id: 'mfloos',
    label: 'إم فلوس',
    badge: 'M-Floos',
    defaultEnabled: true,
    activeClass: 'border-violet-600 bg-violet-50/50 shadow-xs'
  },
  {
    id: 'cash',
    label: 'كاش',
    badge: 'محفظة كاش',
    defaultEnabled: true,
    activeClass: 'border-orange-500 bg-orange-50/50 shadow-xs'
  },
  {
    id: 'mobile-money',
    label: 'موبايل موني',
    badge: 'Mobile Money',
    defaultEnabled: true,
    activeClass: 'border-rose-600 bg-rose-50/50 shadow-xs'
  },
  {
    id: 'pyes',
    label: 'بيس',
    badge: 'Pyes',
    defaultEnabled: true,
    activeClass: 'border-green-600 bg-green-50/50 shadow-xs'
  },
  {
    id: 'onecash',
    label: 'ون كاش',
    badge: 'OneCash',
    defaultEnabled: true,
    activeClass: 'border-sky-600 bg-sky-50/50 shadow-xs'
  },
  {
    id: 'floosak',
    label: 'فلوسك',
    badge: 'Floosak',
    defaultEnabled: true,
    activeClass: 'border-amber-500 bg-amber-50/60 shadow-xs'
  },
  {
    id: 'bank-transfer',
    label: 'تحويل بنكي',
    badge: 'الكريمي / كاك بنك / التضامن',
    defaultEnabled: false,
    activeClass: 'border-sky-500 bg-sky-50/50 shadow-xs'
  }
];

export const VALID_PAYMENT_METHOD_IDS = PAYMENT_METHODS_CATALOG.map((m) => m.id);

export function isValidPaymentMethodId(methodId) {
  if (!methodId || typeof methodId !== 'string') return false;
  const trimmed = methodId.trim();
  return VALID_PAYMENT_METHOD_IDS.includes(trimmed) || /^[a-z0-9_-]{2,50}$/i.test(trimmed);
}

export function getPaymentMethodLabel(methodId, rawConfig = null) {
  if (!methodId) return 'الدفع عند الاستلام';
  const customEntry = rawConfig && typeof rawConfig === 'object' ? rawConfig[methodId] : null;
  if (customEntry?.label && String(customEntry.label).trim()) {
    return String(customEntry.label).trim();
  }
  const found = PAYMENT_METHODS_CATALOG.find((m) => m.id === methodId);
  return found ? found.label : String(methodId);
}

export function getDefaultFieldsForMethod(methodId) {
  if (methodId === 'cod') return [];
  return [
    {
      id: `${methodId}-ref`,
      label: 'الرقم المرجعي للعملية',
      type: 'text',
      value: '',
      placeholder: 'أدخل الرقم المرجعي أو رقم الحوالة بعد الدفع...',
      required: true
    },
    {
      id: `${methodId}-receipt`,
      label: 'صورة إشعار التحويل',
      type: 'image',
      value: '',
      placeholder: '',
      required: false
    }
  ];
}

export function getDefaultPaymentMethodsConfig() {
  const config = {};
  for (const m of PAYMENT_METHODS_CATALOG) {
    config[m.id] = {
      id: m.id,
      label: m.label,
      logoUrl: '',
      isCustom: false,
      enabled: m.defaultEnabled !== false,
      fields: getDefaultFieldsForMethod(m.id)
    };
  }
  return config;
}

export function normalizePaymentField(field, idx = 0) {
  const type = ['readonly', 'text', 'image'].includes(field?.type) ? field.type : 'text';
  return {
    id: String(field?.id || `pf-${Date.now()}-${idx}`).slice(0, 60),
    label: String(field?.label || '').trim().slice(0, 120) || (
      type === 'readonly' ? 'معلومات الحساب' : type === 'image' ? 'صورة إشعار التحويل' : 'الرقم المرجعي'
    ),
    type,
    value: type === 'readonly' ? String(field?.value || '').slice(0, 300) : '',
    placeholder: type === 'text' ? String(field?.placeholder || '').slice(0, 140) : '',
    required: type === 'readonly' ? false : Boolean(field?.required)
  };
}

export function resolvePaymentMethodsConfig(rawConfig) {
  const defaults = getDefaultPaymentMethodsConfig();
  if (!rawConfig || typeof rawConfig !== 'object') return defaults;

  const resolved = {};
  // 1. Built-in Yemeni wallets & payment catalog methods
  for (const m of PAYMENT_METHODS_CATALOG) {
    const saved = rawConfig[m.id];
    if (saved && typeof saved === 'object') {
      const fields = Array.isArray(saved.fields)
        ? saved.fields.slice(0, MAX_PAYMENT_FIELDS).map((f, i) => normalizePaymentField(f, i))
        : defaults[m.id].fields;
      resolved[m.id] = {
        id: m.id,
        label: String(saved.label || m.label).trim().slice(0, 80) || m.label,
        logoUrl: typeof saved.logoUrl === 'string' ? saved.logoUrl.trim() : '',
        isCustom: false,
        enabled: saved.enabled !== false,
        fields
      };
    } else {
      resolved[m.id] = defaults[m.id];
    }
  }

  // 2. Preserve any custom payment methods created by Admin
  let totalCount = Object.keys(resolved).length;
  for (const [key, saved] of Object.entries(rawConfig)) {
    if (resolved[key] || totalCount >= MAX_PAYMENT_METHODS) continue;
    if (!saved || typeof saved !== 'object' || !/^[a-z0-9_-]{2,50}$/i.test(key)) continue;
    const label = String(saved.label || '').trim().slice(0, 80);
    if (!label) continue;
    const fields = Array.isArray(saved.fields)
      ? saved.fields.slice(0, MAX_PAYMENT_FIELDS).map((f, i) => normalizePaymentField(f, i))
      : [];
    resolved[key] = {
      id: key,
      label,
      logoUrl: typeof saved.logoUrl === 'string' ? saved.logoUrl.trim() : '',
      isCustom: true,
      enabled: saved.enabled !== false,
      fields
    };
    totalCount++;
  }

  return resolved;
}

export function getAllPaymentMethods(rawConfig) {
  const resolved = resolvePaymentMethodsConfig(rawConfig);
  const catalogById = new Map(PAYMENT_METHODS_CATALOG.map((m) => [m.id, m]));
  return Object.values(resolved).map((entry) => {
    const base = catalogById.get(entry.id);
    return {
      id: entry.id,
      label: entry.label || base?.label || entry.id,
      logoUrl: entry.logoUrl || '',
      isCustom: Boolean(entry.isCustom),
      enabled: entry.enabled !== false,
      fields: Array.isArray(entry.fields) ? entry.fields : [],
      activeClass: base?.activeClass || 'border-brand-500 bg-brand-50/50 shadow-xs'
    };
  });
}
