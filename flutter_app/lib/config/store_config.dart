/// Centralized store configuration for the Al-Hubaishi Shoes Mobile App.
/// Replace [initialStoreUrl] with your permanent production HTTPS domain
/// before publishing the release app to Google Play or Apple App Store.
class StoreConfig {
  static const String initialStoreUrl =
      'https://appassets.androidplatform.net/';

  static const String storeName = 'الحبيشي لماركات الأحذية';
  static const String appShortName = 'الحبيشي للأحذية';
  static const String whatsappNumber = '967777711082';
  static const String displayPhone = '+967 777 711 082';
  static const String contactEmail = 'abomohmdabrahim7727@gmail.com';

  static const int brandGoldHex = 0xFFB45309;
  static const int brandDarkGoldHex = 0xFF92400E;
  static const int brandCreamHex = 0xFFFFFBEB;

  static const Set<String> externalSocialHosts = {
    'wa.me',
    'api.whatsapp.com',
    'whatsapp.com',
    'www.whatsapp.com',
    'facebook.com',
    'www.facebook.com',
    'm.facebook.com',
    'fb.com',
    'instagram.com',
    'www.instagram.com',
    'tiktok.com',
    'www.tiktok.com',
    'vm.tiktok.com',
    't.me',
    'telegram.me',
    'www.youtube.com',
    'youtube.com',
    'youtu.be',
  };

  /// Returns true if [uri] should be opened outside WebView in native apps.
  static bool isExternalNavigation(Uri uri, String activeStoreHost) {
    final scheme = uri.scheme.toLowerCase();
    if (scheme != 'http' && scheme != 'https') {
      return true;
    }

    final host = uri.host.toLowerCase();
    if (host.isEmpty) return false;
    if (host == activeStoreHost.toLowerCase()) return false;

    for (final socialHost in externalSocialHosts) {
      if (host == socialHost || host.endsWith('.$socialHost')) {
        return true;
      }
    }
    return false;
  }
}
