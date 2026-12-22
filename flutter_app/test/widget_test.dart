import 'package:flutter_test/flutter_test.dart';
import 'package:alhubaishi_shoes_app/config/store_config.dart';
import 'package:alhubaishi_shoes_app/main.dart';

void main() {
  testWidgets('AlHubaishiStoreApp renders cleanly without WebView platform', (
    WidgetTester tester,
  ) async {
    await tester.pumpWidget(const AlHubaishiStoreApp(enableWebView: false));
    expect(find.byType(AlHubaishiStoreApp), findsOneWidget);
  });

  test('External navigation detects social & messenger URLs cleanly', () {
    const storeHost = 'alhubaishi-shoes.com';

    expect(
      StoreConfig.isExternalNavigation(
        Uri.parse('https://alhubaishi-shoes.com/#womens-shoes'),
        storeHost,
      ),
      isFalse,
    );
    expect(
      StoreConfig.isExternalNavigation(
        Uri.parse(StoreConfig.initialStoreUrl),
        Uri.parse(StoreConfig.initialStoreUrl).host,
      ),
      isFalse,
    );
    expect(
      StoreConfig.isExternalNavigation(
        Uri.parse('https://wa.me/967777711082'),
        storeHost,
      ),
      isTrue,
    );
    expect(
      StoreConfig.isExternalNavigation(
        Uri.parse('https://www.facebook.com/hobishishoes/'),
        storeHost,
      ),
      isTrue,
    );
    expect(
      StoreConfig.isExternalNavigation(
        Uri.parse('tel:+967777711082'),
        storeHost,
      ),
      isTrue,
    );
  });
}
