import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'config/store_config.dart';
import 'screens/store_webview_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Color(StoreConfig.brandDarkGoldHex),
      statusBarIconBrightness: Brightness.light,
      statusBarBrightness: Brightness.dark,
    ),
  );
  runApp(const AlHubaishiStoreApp());
}

/// Root Flutter application for Al-Hubaishi Shoes Brands (Android & iOS).
class AlHubaishiStoreApp extends StatelessWidget {
  const AlHubaishiStoreApp({super.key, this.enableWebView = true});

  final bool enableWebView;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: StoreConfig.storeName,
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(StoreConfig.brandGoldHex),
          primary: const Color(StoreConfig.brandGoldHex),
        ),
        scaffoldBackgroundColor: const Color(StoreConfig.brandCreamHex),
        useMaterial3: true,
      ),
      builder: (context, child) {
        return Directionality(
          textDirection: TextDirection.rtl,
          child: child ?? const SizedBox.shrink(),
        );
      },
      home: StoreWebViewScreen(enableWebView: enableWebView),
    );
  }
}
