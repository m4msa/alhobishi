import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../config/store_config.dart';

/// Native WebView wrapper screen backed by platform Android WebView and iOS WKWebView
/// via a zero-dependency MethodChannel bridge so builds work offline without external plugins.
class StoreWebViewScreen extends StatefulWidget {
  const StoreWebViewScreen({super.key, this.enableWebView = true});

  /// Disabled in widget tests where platform views are not registered.
  final bool enableWebView;

  @override
  State<StoreWebViewScreen> createState() => _StoreWebViewScreenState();
}

class _StoreWebViewScreenState extends State<StoreWebViewScreen> {
  static const String _viewType = 'alhubaishi_store/webview';
  static const MethodChannel _bridge = MethodChannel('alhubaishi_store/bridge');

  int _loadingProgress = 0;
  bool _hasCompletedInitialLoad = false;
  bool _hasError = false;
  String _errorMessage = '';
  String _currentStoreUrl = StoreConfig.initialStoreUrl;
  DateTime? _lastBackPressedAt;

  @override
  void initState() {
    super.initState();
    if (widget.enableWebView) {
      _bridge.setMethodCallHandler(_handlePlatformCallback);
    } else {
      _hasCompletedInitialLoad = true;
    }
  }

  @override
  void dispose() {
    if (widget.enableWebView) {
      _bridge.setMethodCallHandler(null);
    }
    super.dispose();
  }

  Future<dynamic> _handlePlatformCallback(MethodCall call) async {
    if (!mounted) return null;
    switch (call.method) {
      case 'onProgress':
        final args = call.arguments as Map<dynamic, dynamic>?;
        final progress = (args?['progress'] as num?)?.toInt() ?? 0;
        setState(() {
          _loadingProgress = progress;
          if (progress >= 85 && !_hasError) {
            _hasCompletedInitialLoad = true;
          }
        });
        break;
      case 'onPageStarted':
        setState(() {
          _hasError = false;
          _errorMessage = '';
        });
        break;
      case 'onPageFinished':
        setState(() {
          _loadingProgress = 100;
          _hasCompletedInitialLoad = true;
        });
        break;
      case 'onError':
        final args = call.arguments as Map<dynamic, dynamic>?;
        final msg = (args?['message'] as String?) ?? '';
        setState(() {
          _hasError = true;
          _hasCompletedInitialLoad = true;
          _errorMessage = msg.isNotEmpty
              ? msg
              : 'تعذر الاتصال بخادم المتجر، تأكد من توفر الإنترنت.';
        });
        break;
    }
    return null;
  }

  Future<void> _openWhatsAppDirect() async {
    final uri = Uri.parse(
      'https://wa.me/${StoreConfig.whatsappNumber}?text=${Uri.encodeComponent('مرحباً، أرغب بالتواصل مع ${StoreConfig.storeName}')}',
    );
    try {
      await _bridge.invokeMethod<bool>('openExternal', {'url': uri.toString()});
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('تعذر فتح تطبيق واتساب على هذا الجهاز')),
        );
      }
    }
  }

  Future<void> _reloadStore() async {
    setState(() {
      _hasError = false;
      _loadingProgress = 10;
    });
    await _bridge.invokeMethod<bool>('loadUrl', {'url': _currentStoreUrl});
  }

  Future<void> _showUpdateUrlDialog() async {
    final textController = TextEditingController(text: _currentStoreUrl);
    final updatedUrl = await showDialog<String>(
      context: context,
      builder: (ctx) => Directionality(
        textDirection: TextDirection.rtl,
        child: AlertDialog(
          title: const Text(
            'تحديث رابط المتجر',
            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
          ),
          content: TextField(
            controller: textController,
            textDirection: TextDirection.ltr,
            decoration: const InputDecoration(
              hintText: 'https://your-domain.com',
              border: OutlineInputBorder(),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(ctx).pop(),
              child: const Text('إلغاء'),
            ),
            ElevatedButton(
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(StoreConfig.brandGoldHex),
                foregroundColor: Colors.white,
              ),
              onPressed: () {
                final val = textController.text.trim();
                if (val.startsWith('http://') || val.startsWith('https://')) {
                  Navigator.of(ctx).pop(val);
                }
              },
              child: const Text('حفظ وتشغيل'),
            ),
          ],
        ),
      ),
    );

    if (updatedUrl != null && updatedUrl.isNotEmpty && mounted) {
      setState(() {
        _currentStoreUrl = updatedUrl;
        _hasError = false;
        _loadingProgress = 10;
      });
      await _bridge.invokeMethod<bool>('loadUrl', {'url': updatedUrl});
    }
  }

  Future<bool> _handleBackNavigation() async {
    try {
      final canGoBack = await _bridge.invokeMethod<bool>('canGoBack') ?? false;
      if (canGoBack) {
        await _bridge.invokeMethod<bool>('goBack');
        return false;
      }
    } catch (_) {}

    final now = DateTime.now();
    if (_lastBackPressedAt == null ||
        now.difference(_lastBackPressedAt!) > const Duration(seconds: 2)) {
      _lastBackPressedAt = now;
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('اضغط مرة أخرى للخروج من تطبيق الحبيشي للأحذية'),
            duration: Duration(seconds: 2),
          ),
        );
      }
      return false;
    }
    return true;
  }

  Widget _buildNativeWebView() {
    final creationParams = <String, dynamic>{
      'initialUrl': _currentStoreUrl,
    };

    if (defaultTargetPlatform == TargetPlatform.android) {
      return AndroidView(
        viewType: _viewType,
        layoutDirection: TextDirection.rtl,
        creationParams: creationParams,
        creationParamsCodec: const StandardMessageCodec(),
      );
    }

    if (defaultTargetPlatform == TargetPlatform.iOS) {
      return UiKitView(
        viewType: _viewType,
        layoutDirection: TextDirection.rtl,
        creationParams: creationParams,
        creationParamsCodec: const StandardMessageCodec(),
      );
    }

    return const SizedBox.shrink();
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, result) async {
        if (didPop) return;
        final shouldExit = await _handleBackNavigation();
        if (shouldExit && context.mounted) {
          await SystemNavigator.pop();
        }
      },
      child: Scaffold(
        backgroundColor: const Color(StoreConfig.brandCreamHex),
        body: SafeArea(
          child: Stack(
            children: [
              if (widget.enableWebView) _buildNativeWebView(),

              if (_hasError) _buildErrorOverlay(),

              if (!_hasCompletedInitialLoad && !_hasError) _buildSplashOverlay(),

              if (_loadingProgress > 0 && _loadingProgress < 100 && !_hasError)
                Positioned(
                  top: 0,
                  left: 0,
                  right: 0,
                  child: LinearProgressIndicator(
                    value: _loadingProgress / 100.0,
                    minHeight: 3,
                    backgroundColor: Colors.amber.shade100,
                    valueColor: const AlwaysStoppedAnimation<Color>(
                      Color(StoreConfig.brandGoldHex),
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSplashOverlay() {
    return Container(
      width: double.infinity,
      height: double.infinity,
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Color(StoreConfig.brandDarkGoldHex),
            Color(StoreConfig.brandGoldHex),
          ],
        ),
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.12),
              borderRadius: BorderRadius.circular(28),
              border: Border.all(
                color: Colors.amber.shade200.withValues(alpha: 0.5),
                width: 1.5,
              ),
            ),
            child: Image.asset(
              'assets/logo.png',
              width: 180,
              fit: BoxFit.contain,
            ),
          ),
          const SizedBox(height: 22),
          const Text(
            StoreConfig.storeName,
            style: TextStyle(
              color: Colors.white,
              fontSize: 22,
              fontWeight: FontWeight.w900,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            'عالم الماركات الأصلية للأحذية · إب - شارع العدين',
            style: TextStyle(
              color: Colors.amber.shade100,
              fontSize: 13,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 28),
          const SizedBox(
            width: 32,
            height: 32,
            child: CircularProgressIndicator(
              strokeWidth: 3,
              valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildErrorOverlay() {
    return Container(
      width: double.infinity,
      height: double.infinity,
      color: const Color(StoreConfig.brandCreamHex),
      padding: const EdgeInsets.all(24),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 400),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Image.asset('assets/logo.png', width: 140),
              const SizedBox(height: 20),
              const Icon(
                Icons.wifi_off_rounded,
                size: 48,
                color: Color(StoreConfig.brandGoldHex),
              ),
              const SizedBox(height: 12),
              const Text(
                'تعذر فتح المتجر حالياً',
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontSize: 19,
                  fontWeight: FontWeight.w900,
                  color: Color(0xFF1E293B),
                ),
              ),
              const SizedBox(height: 8),
              Text(
                _errorMessage.isNotEmpty
                    ? _errorMessage
                    : 'تحقق من اتصال الإنترنت أو من تحديث رابط الاستضافة الدائم.',
                textAlign: TextAlign.center,
                style: const TextStyle(
                  fontSize: 13,
                  color: Color(0xFF475569),
                  height: 1.5,
                ),
              ),
              const SizedBox(height: 24),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton.icon(
                  onPressed: _reloadStore,
                  icon: const Icon(Icons.refresh_rounded),
                  label: const Text(
                    'إعادة المحاولة',
                    style: TextStyle(fontWeight: FontWeight.bold, fontSize: 15),
                  ),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(StoreConfig.brandGoldHex),
                    foregroundColor: Colors.white,
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 10),
              SizedBox(
                width: double.infinity,
                child: OutlinedButton.icon(
                  onPressed: _openWhatsAppDirect,
                  icon: const Icon(Icons.chat_rounded, color: Color(0xFF059669)),
                  label: const Text(
                    'الطلب والتواصل عبر واتساب (+967 777 711 082)',
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      color: Color(0xFF065F46),
                    ),
                  ),
                  style: OutlinedButton.styleFrom(
                    padding: const EdgeInsets.symmetric(vertical: 13),
                    side: const BorderSide(color: Color(0xFF10B981)),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 8),
              TextButton.icon(
                onPressed: _showUpdateUrlDialog,
                icon: const Icon(Icons.link_rounded, size: 18),
                label: const Text('تغيير رابط المتجر المؤقت'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
