/**
 * Automatic client-side media compression & validation utility
 * for Al-Hubaishi Shoes Brands (الحبيشي لماركات الأحذية).
 *
 * Resizes and encodes images to WebP (with JPEG fallback) before saving/uploading
 * so logo, products, banners, stories, payment receipts, and custom designs stay fast & lightweight.
 */

export const COMPRESSION_PRESETS = {
  logo: { maxWidth: 512, maxHeight: 512, quality: 0.85, maxRawBytes: 10 * 1024 * 1024, preferWebp: true },
  paymentLogo: { maxWidth: 256, maxHeight: 256, quality: 0.85, maxRawBytes: 5 * 1024 * 1024, preferWebp: true },
  product: { maxWidth: 1200, maxHeight: 1200, quality: 0.8, maxRawBytes: 12 * 1024 * 1024, preferWebp: true },
  banner: { maxWidth: 1440, maxHeight: 900, quality: 0.8, maxRawBytes: 12 * 1024 * 1024, preferWebp: true },
  story: { maxWidth: 1080, maxHeight: 1920, quality: 0.78, maxRawBytes: 12 * 1024 * 1024, preferWebp: true },
  receipt: { maxWidth: 1200, maxHeight: 1600, quality: 0.78, maxRawBytes: 10 * 1024 * 1024, preferWebp: true },
  design: { maxWidth: 1200, maxHeight: 1200, quality: 0.82, maxRawBytes: 10 * 1024 * 1024, preferWebp: true }
};

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function canEncodeWebP() {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 2;
    canvas.height = 2;
    return canvas.toDataURL('image/webp').startsWith('data:image/webp');
  } catch {
    return false;
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('تعذر قراءة الملف من الجهاز.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('تعذر فتح الصورة للمعالجة.'));
    img.src = src;
  });
}

/**
 * Compress an image File to a lightweight Data URL.
 * @param {File} file
 * @param {keyof COMPRESSION_PRESETS} presetName
 * @returns {Promise<{ dataUrl: string, originalSize: number, compressedSize: number, savingsPercent: number, width: number, height: number, mimeType: string }>}
 */
export async function compressImageFile(file, presetName = 'product') {
  if (!file || !file.type?.startsWith('image/')) {
    throw new Error('يرجى اختيار ملف صورة صالح.');
  }

  const preset = COMPRESSION_PRESETS[presetName] || COMPRESSION_PRESETS.product;
  if (file.size > preset.maxRawBytes) {
    throw new Error(`حجم الصورة كبير جداً (الحد الأقصى ${formatBytes(preset.maxRawBytes)}).`);
  }

  // Keep vector SVGs and animated GIFs untouched so animation/sharpness is preserved
  if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
    const dataUrl = await readFileAsDataUrl(file);
    return {
      dataUrl,
      originalSize: file.size,
      compressedSize: file.size,
      savingsPercent: 0,
      width: 0,
      height: 0,
      mimeType: file.type
    };
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(rawDataUrl);

  let targetW = img.naturalWidth || img.width;
  let targetH = img.naturalHeight || img.height;

  const scaleW = preset.maxWidth / targetW;
  const scaleH = preset.maxHeight / targetH;
  const scale = Math.min(1, scaleW, scaleH);
  targetW = Math.max(1, Math.round(targetW * scale));
  targetH = Math.max(1, Math.round(targetH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      dataUrl: rawDataUrl,
      originalSize: file.size,
      compressedSize: file.size,
      savingsPercent: 0,
      width: targetW,
      height: targetH,
      mimeType: file.type
    };
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, targetW, targetH);

  const supportsWebP = preset.preferWebp && canEncodeWebP();
  const outputMime = supportsWebP ? 'image/webp' : 'image/jpeg';

  // If JPEG fallback on transparent image, paint white background first
  if (outputMime === 'image/jpeg' && file.type === 'image/png') {
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.globalCompositeOperation = 'source-over';
  }

  const compressedDataUrl = canvas.toDataURL(outputMime, preset.quality);
  const base64Part = compressedDataUrl.split(',')[1] || '';
  const estimatedBytes = Math.round((base64Part.length * 3) / 4);

  // If compression actually made it larger (rare for tiny already-optimized images), keep original
  if (estimatedBytes >= file.size && scale === 1) {
    return {
      dataUrl: rawDataUrl,
      originalSize: file.size,
      compressedSize: file.size,
      savingsPercent: 0,
      width: img.naturalWidth || targetW,
      height: img.naturalHeight || targetH,
      mimeType: file.type
    };
  }

  const savingsPercent = file.size > 0
    ? Math.max(0, Math.round((1 - estimatedBytes / file.size) * 100))
    : 0;

  return {
    dataUrl: compressedDataUrl,
    originalSize: file.size,
    compressedSize: estimatedBytes,
    savingsPercent,
    width: targetW,
    height: targetH,
    mimeType: outputMime
  };
}

/**
 * Validate a video file size & duration and return metadata (optional warning for large videos).
 * Browser-only JavaScript cannot losslessly re-encode MP4 quickly without WASM ffmpeg,
 * so we enforce smart limits and extract a lightweight WebP poster frame.
 */
export async function processVideoFile(file, { maxSizeBytes = 20 * 1024 * 1024, maxDurationSec = 90 } = {}) {
  if (!file || !file.type?.startsWith('video/')) {
    throw new Error('يرجى اختيار ملف فيديو صالح (MP4, MOV, WebM).');
  }
  if (file.size > maxSizeBytes) {
    throw new Error(`حجم الفيديو كبير (${formatBytes(file.size)}). يُنصح بضغطه لأقل من ${formatBytes(maxSizeBytes)} لسرعة تحميل المتجر.`);
  }

  const dataUrl = await readFileAsDataUrl(file);
  let duration = 0;
  let width = 0;
  let height = 0;
  let posterDataUrl = '';

  try {
    const objectUrl = URL.createObjectURL(file);
    const meta = await new Promise((resolve, reject) => {
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.muted = true;
      video.playsInline = true;
      video.onloadeddata = () => {
        const targetTime = Math.min(0.5, (video.duration || 0) / 4);
        video.currentTime = targetTime;
      };
      video.onseeked = () => {
        try {
          const canvas = document.createElement('canvas');
          const vw = video.videoWidth || 640;
          const vh = video.videoHeight || 360;
          const scale = Math.min(1, 720 / Math.max(vw, vh));
          canvas.width = Math.round(vw * scale);
          canvas.height = Math.round(vh * scale);
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
          const mime = canEncodeWebP() ? 'image/webp' : 'image/jpeg';
          const poster = canvas.toDataURL(mime, 0.75);
          resolve({ duration: video.duration || 0, width: vw, height: vh, poster });
        } catch {
          resolve({ duration: video.duration || 0, width: video.videoWidth || 0, height: video.videoHeight || 0, poster: '' });
        }
      };
      video.onerror = () => reject(new Error('video metadata error'));
      video.src = objectUrl;
    });
    URL.revokeObjectURL(objectUrl);
    duration = meta.duration;
    width = meta.width;
    height = meta.height;
    posterDataUrl = meta.poster;
  } catch {
    // Non-fatal: still accept video if metadata extraction fails
  }

  return {
    dataUrl,
    originalSize: file.size,
    duration,
    width,
    height,
    posterDataUrl,
    warning: duration > maxDurationSec
      ? `تنبيه: مدة الفيديو طويلة (${Math.round(duration)} ثانية) وقد تبطئ التحميل.`
      : (file.size > 8 * 1024 * 1024 ? `تنبيه: حجم الفيديو ${formatBytes(file.size)} — يُفضّل تقليله لسرعة أفضل.` : '')
  };
}
