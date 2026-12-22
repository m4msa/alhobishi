import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_EMAIL_LOGO_PATH = path.join(__dirname, 'assets', 'email-logo.png');
const LOGO_CID = 'store-logo@alhobishi';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeHex(value, fallback) {
  const s = String(value || '').trim();
  return /^#[0-9A-Fa-f]{6}$/.test(s) || /^#[0-9A-Fa-f]{3}$/.test(s) ? s : fallback;
}

function safeLinkUrl(value) {
  const s = String(value || '').trim();
  return /^https?:\/\//i.test(s) ? s : '';
}

function getLogoAttachment(settings = {}) {
  // Always prefer the optimized PNG email asset for universal Gmail/Outlook/Apple Mail support
  if (fs.existsSync(DEFAULT_EMAIL_LOGO_PATH)) {
    return {
      filename: 'logo.png',
      path: DEFAULT_EMAIL_LOGO_PATH,
      cid: LOGO_CID,
      contentDisposition: 'inline'
    };
  }
  const logoUrl = String(settings?.logoUrl || '').trim();
  if (logoUrl.startsWith('data:image/')) {
    const match = logoUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
    if (match) {
      return {
        filename: 'logo.png',
        content: Buffer.from(match[2], 'base64'),
        contentType: match[1],
        cid: LOGO_CID,
        contentDisposition: 'inline'
      };
    }
  }
  return null;
}

/**
 * Render a luxury, table-based, RTL Arabic email matching the store's active theme identity.
 */
function buildBrandedEmail({
  settings = {},
  preheader = '',
  badgeText = '',
  heading = '',
  greeting = '',
  bodyParagraphs = [],
  codeValue = '',
  codeLabel = '',
  expiryNotice = '',
  securityNote = '',
  statusBanner = null // { icon, title, subtitle }
}) {
  const storeName = escapeHtml(settings?.storeName || 'الحبيشي لماركات الأحذية');
  const storeSubtitle = escapeHtml(settings?.storeSubtitle || 'أفخم ماركات الأحذية العالمية');
  const storeLocation = escapeHtml(settings?.storeLocation || '');
  const displayPhone = escapeHtml(settings?.displayPhoneNumber || '');
  const whatsappDigits = String(settings?.whatsappNumber || '').replace(/\D/g, '');
  const contactEmail = escapeHtml(settings?.contactEmail || '');

  // Active store theme colors
  const primary = safeHex(settings?.headerBgColor || settings?.accentColor || settings?.buttonBgColor, '#B45309');
  const primaryDark = safeHex(settings?.announcementBgColor || settings?.heroBtnBgColor, '#A32E45');
  const secondary = safeHex(settings?.secondaryColor, '#D97706');
  const outerBg = safeHex(settings?.storeBgColor, '#FFFBEB');
  const cardBg = safeHex(settings?.cardBgColor, '#FFFFFF');
  const borderColor = safeHex(settings?.borderColor, '#F5D0D8');
  const textPrimary = safeHex(settings?.textPrimaryColor, '#0F172A');
  const textSecondary = safeHex(settings?.textSecondaryColor, '#475569');
  const headerText = safeHex(settings?.headerTextColor, '#FFFFFF');

  const logoAttachment = getLogoAttachment(settings);
  const attachments = logoAttachment ? [logoAttachment] : [];

  const socialLinks = [
    whatsappDigits ? { label: 'واتساب', url: `https://wa.me/${whatsappDigits}` } : null,
    safeLinkUrl(settings?.instagramUrl) ? { label: 'إنستغرام', url: safeLinkUrl(settings.instagramUrl) } : null,
    safeLinkUrl(settings?.tiktokUrl) ? { label: 'تيك توك', url: safeLinkUrl(settings.tiktokUrl) } : null,
    safeLinkUrl(settings?.snapchatUrl) ? { label: 'سناب شات', url: safeLinkUrl(settings.snapchatUrl) } : null
  ].filter(Boolean);

  const paragraphsHtml = bodyParagraphs
    .map(
      (p) =>
        `<p style="margin:0 0 14px 0;color:${textSecondary};font-size:14px;line-height:1.85;font-weight:500;">${p}</p>`
    )
    .join('');

  const codeBlockHtml = codeValue
    ? `
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:24px 0 18px 0;">
        <tr>
          <td align="center" style="background:${outerBg};border:2px dashed ${primary};border-radius:18px;padding:22px 16px;">
            ${
              codeLabel
                ? `<div style="font-size:12px;font-weight:700;color:${primaryDark};margin-bottom:10px;letter-spacing:0.2px;">${escapeHtml(codeLabel)}</div>`
                : ''
            }
            <div dir="ltr" style="display:inline-block;background:${cardBg};border:1px solid ${borderColor};border-radius:14px;padding:12px 26px;font-family:'Courier New',Courier,monospace;font-size:32px;font-weight:900;letter-spacing:8px;color:${primaryDark};line-height:1.2;">
              ${escapeHtml(codeValue)}
            </div>
            ${
              expiryNotice
                ? `<div style="font-size:12px;color:${textSecondary};margin-top:12px;font-weight:600;">${expiryNotice}</div>`
                : ''
            }
          </td>
        </tr>
      </table>
    `
    : '';

  const statusBlockHtml = statusBanner
    ? `
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:20px 0;">
        <tr>
          <td align="center" style="background:#ECFDF5;border:1px solid #A7F3D0;border-radius:18px;padding:20px 16px;">
            <div style="font-size:28px;line-height:1;margin-bottom:8px;">${statusBanner.icon || '✅'}</div>
            <div style="font-size:15px;font-weight:800;color:#065F46;margin-bottom:4px;">${escapeHtml(statusBanner.title)}</div>
            <div style="font-size:12px;color:#047857;line-height:1.7;">${escapeHtml(statusBanner.subtitle)}</div>
          </td>
        </tr>
      </table>
    `
    : '';

  const securityHtml = securityNote
    ? `
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:18px;">
        <tr>
          <td style="background:#F8FAFC;border:1px solid #E2E8F0;border-right:4px solid ${primary};border-radius:12px;padding:12px 14px;font-size:12px;color:#64748B;line-height:1.75;">
            🔒 ${securityNote}
          </td>
        </tr>
      </table>
    `
    : '';

  const socialHtml = socialLinks.length
    ? `
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:12px auto 8px auto;">
        <tr>
          ${socialLinks
            .map(
              (link) => `
                <td style="padding:0 5px;">
                  <a href="${escapeHtml(link.url)}" target="_blank" style="display:inline-block;padding:6px 12px;border-radius:999px;background:${cardBg};border:1px solid ${borderColor};color:${primaryDark};text-decoration:none;font-size:11px;font-weight:700;">
                    ${escapeHtml(link.label)}
                  </a>
                </td>
              `
            )
            .join('')}
        </tr>
      </table>
    `
    : '';

  const logoHtml = logoAttachment
    ? `
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto 14px auto;">
        <tr>
          <td align="center" style="background:#FFFFFF;border-radius:999px;padding:5px;border:3px solid rgba(255,255,255,0.65);box-shadow:0 6px 18px rgba(0,0,0,0.12);">
            <img src="cid:${LOGO_CID}" width="78" height="78" alt="${storeName}" style="display:block;border-radius:999px;width:78px;height:78px;object-fit:cover;" />
          </td>
        </tr>
      </table>
    `
    : '';

  const year = new Date().getFullYear();

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(heading)} - ${storeName}</title>
</head>
<body dir="rtl" style="margin:0;padding:0;background-color:${outerBg};font-family:'Segoe UI',Tahoma,Arial,sans-serif;direction:rtl;">
  <!-- Preheader hidden text -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(preheader)}</div>

  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:${outerBg};padding:24px 12px;">
    <tr>
      <td align="center">
        <!-- Main Email Container -->
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:560px;background-color:${cardBg};border-radius:26px;overflow:hidden;border:1px solid ${borderColor};box-shadow:0 12px 32px rgba(15,23,42,0.08);">
          
          <!-- Top Accent Ribbon -->
          <tr>
            <td style="height:6px;background:linear-gradient(90deg, ${primaryDark}, ${primary}, ${secondary});font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Branded Header with Store Logo -->
          <tr>
            <td align="center" style="background:linear-gradient(135deg, ${primary} 0%, ${primaryDark} 100%);background-color:${primary};padding:30px 24px 26px 24px;text-align:center;">
              ${logoHtml}
              <h1 style="margin:0;color:${headerText};font-size:21px;font-weight:900;letter-spacing:-0.2px;line-height:1.4;">${storeName}</h1>
              <p style="margin:5px 0 0 0;color:${headerText};opacity:0.9;font-size:12px;font-weight:600;">${storeSubtitle}</p>
            </td>
          </tr>

          <!-- Body Card -->
          <tr>
            <td style="padding:30px 28px 26px 28px;text-align:right;" dir="rtl">
              ${
                badgeText
                  ? `<div style="display:inline-block;background:${outerBg};color:${primaryDark};border:1px solid ${borderColor};font-size:11px;font-weight:800;padding:5px 12px;border-radius:999px;margin-bottom:14px;">✨ ${escapeHtml(badgeText)}</div>`
                  : ''
              }
              <h2 style="margin:0 0 12px 0;color:${textPrimary};font-size:20px;font-weight:900;line-height:1.45;">${escapeHtml(heading)}</h2>
              ${
                greeting
                  ? `<p style="margin:0 0 10px 0;color:${textPrimary};font-size:14px;font-weight:700;">${greeting}</p>`
                  : ''
              }
              ${paragraphsHtml}
              ${codeBlockHtml}
              ${statusBlockHtml}
              ${securityHtml}
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 28px;">
              <div style="height:1px;background:${borderColor};font-size:0;line-height:0;">&nbsp;</div>
            </td>
          </tr>

          <!-- Branded Footer -->
          <tr>
            <td align="center" style="background-color:${outerBg};padding:22px 24px;text-align:center;">
              ${socialHtml}
              <p style="margin:10px 0 4px 0;color:${textPrimary};font-size:12px;font-weight:800;">${storeName}</p>
              ${
                storeLocation || displayPhone || contactEmail
                  ? `<p style="margin:0 0 6px 0;color:${textSecondary};font-size:11px;line-height:1.7;">
                      ${[storeLocation, displayPhone ? `<span dir="ltr">${displayPhone}</span>` : '', contactEmail ? `<span dir="ltr">${contactEmail}</span>` : ''].filter(Boolean).join(' • ')}
                    </p>`
                  : ''
              }
              <p style="margin:8px 0 0 0;color:#94A3B8;font-size:10px;">
                هذه رسالة آلية من متجر ${storeName} — © ${year} جميع الحقوق محفوظة.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { html, attachments };
}

export function buildOtpEmail(settings = {}, otpCode, ttlMinutes = 10) {
  const storeName = settings?.storeName || 'الحبيشي لماركات الأحذية';
  const subject = `رمز التحقق (${otpCode}) - ${storeName}`;
  const text = `مرحباً بك في ${storeName}\n\nرمز التحقق لتأكيد بريدك الإلكتروني هو: ${otpCode}\nصالح لمدة ${ttlMinutes} دقائق لمرة واحدة فقط. لا تشارك هذا الرمز مع أي شخص.`;
  const { html, attachments } = buildBrandedEmail({
    settings,
    preheader: `رمز التحقق الخاص بك في ${storeName} هو ${otpCode}`,
    badgeText: 'تأكيد البريد الإلكتروني',
    heading: 'أهلاً بكِ في عائلتنا 🎀',
    greeting: 'شكراً لتسجيلكِ معنا،',
    bodyParagraphs: [
      `يسعدنا انضمامك إلى متجر <strong>${escapeHtml(storeName)}</strong>. لإتمام إنشاء حسابك وتفعيل بريدك الإلكتروني، يرجى إدخال رمز التحقق التالي في صفحة التسجيل:`
    ],
    codeLabel: 'رمز التحقق الرقمي (OTP)',
    codeValue: otpCode,
    expiryNotice: `⏱️ صالح لمدة <strong>${ttlMinutes} دقائق</strong> لمرة واحدة فقط`,
    securityNote: 'لحماية حسابك، لا تشارك هذا الرمز مع أي شخص. إذا لم تطلب إنشاء حساب لدينا، يمكنك تجاهل هذه الرسالة بأمان.'
  });
  return { subject, text, html, attachments };
}

export function buildPasswordResetEmail(settings = {}, { userName = '', tempPassword = '', ttlMinutes = 15 } = {}) {
  const storeName = settings?.storeName || 'الحبيشي لماركات الأحذية';
  const safeName = escapeHtml(userName || 'عميلنا العزيز');
  const subject = `إعادة تعيين كلمة المرور - ${storeName}`;
  const text = `مرحباً ${userName || ''}\n\nتم طلب إعادة تعيين كلمة المرور لحسابك في ${storeName}.\nكلمة المرور المؤقتة الخاصة بك هي: ${tempPassword}\nصالحة لمدة ${ttlMinutes} دقيقة لمرة واحدة فقط.\n\nسجّل الدخول بها، وبعد الدخول مباشرةً ستظهر لك شاشة تعيين كلمة مرور جديدة.\nإذا لم تطلب ذلك، يمكنك تجاهل الرسالة بأمان.`;
  const { html, attachments } = buildBrandedEmail({
    settings,
    preheader: `كلمة المرور المؤقتة لإعادة تعيين حسابك في ${storeName}`,
    badgeText: 'استعادة الحساب',
    heading: 'إعادة تعيين كلمة المرور',
    greeting: `مرحباً ${safeName}،`,
    bodyParagraphs: [
      `تلقّينا طلباً لإعادة تعيين كلمة المرور لحسابك في متجر <strong>${escapeHtml(storeName)}</strong>.`,
      'استخدم كلمة المرور المؤقتة التالية لتسجيل الدخول، وبمجرد دخولك ستظهر لك مباشرةً شاشة كتابة وتأكيد كلمة المرور الجديدة:'
    ],
    codeLabel: 'كلمة المرور المؤقتة',
    codeValue: tempPassword,
    expiryNotice: `⏱️ صالحة لمدة <strong>${ttlMinutes} دقيقة</strong> للاستخدام مرة واحدة فقط`,
    securityNote: 'إذا لم تطلب إعادة تعيين كلمة المرور، يمكنك تجاهل هذه الرسالة بأمان ولن تتغير كلمة مرورك الحالية.'
  });
  return { subject, text, html, attachments };
}

export function buildTestEmail(settings = {}) {
  const storeName = settings?.storeName || 'الحبيشي لماركات الأحذية';
  const subject = `اختبار نجاح خدمة البريد - ${storeName}`;
  const text = `تم ربط بريد متجر ${storeName} بنجاح. جميع رسائل التحقق واستعادة الحساب جاهزة للعمل الآن.`;
  const { html, attachments } = buildBrandedEmail({
    settings,
    preheader: `رسالة اختبار تؤكد نجاح ربط بريد ${storeName}`,
    badgeText: 'اختبار النظام',
    heading: 'تم ربط البريد الإلكتروني بنجاح',
    greeting: 'مرحباً مدير المتجر،',
    bodyParagraphs: [
      `تم التحقق من إعدادات خادم البريد (SMTP) لمتجر <strong>${escapeHtml(storeName)}</strong> بنجاح.`,
      'ستصل جميع رسائل رموز التحقق وإعادة تعيين كلمة المرور لعملائك بهذا التصميم المتناسق مع شعار وهوية متجرك.'
    ],
    statusBanner: {
      icon: '✅',
      title: 'الخدمة جاهزة وتعمل بشكل مثالي',
      subtitle: 'الهوية البصرية والشعار وألوان الثيم النشط مفعّلة تلقائياً في جميع الرسائل.'
    },
    securityNote: 'هذه رسالة اختبار تلقائية من لوحة تحكم إدارة المتجر.'
  });
  return { subject, text, html, attachments };
}
