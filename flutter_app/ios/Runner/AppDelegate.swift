import Flutter
import UIKit
import WebKit

@main
@objc class AppDelegate: FlutterAppDelegate {
  private var bridgeChannel: FlutterMethodChannel?
  private weak var activeWebViewController: StoreWKWebViewWrapper?

  override func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
  ) -> Bool {
    GeneratedPluginRegistrant.register(with: self)

    if let registrar = self.registrar(forPlugin: "AlHubaishiStoreWebViewPlugin") {
      let channel = FlutterMethodChannel(
        name: "alhubaishi_store/bridge",
        binaryMessenger: registrar.messenger()
      )
      self.bridgeChannel = channel

      channel.setMethodCallHandler { [weak self] call, result in
        guard let self = self else { return }
        switch call.method {
        case "canGoBack":
          result(self.activeWebViewController?.canGoBack() ?? false)
        case "goBack":
          self.activeWebViewController?.goBack()
          result(true)
        case "loadUrl":
          if let args = call.arguments as? [String: Any],
             let urlStr = args["url"] as? String, !urlStr.isEmpty {
            self.activeWebViewController?.loadUrl(urlStr)
          }
          result(true)
        case "openExternal":
          if let args = call.arguments as? [String: Any],
             let urlStr = args["url"] as? String,
             let url = URL(string: urlStr) {
            UIApplication.shared.open(url, options: [:]) { success in
              result(success)
            }
          } else {
            result(false)
          }
        default:
          result(FlutterMethodNotImplemented)
        }
      }

      let factory = StoreWKWebViewFactory(
        channel: channel,
        onAttach: { [weak self] wrapper in
          self?.activeWebViewController = wrapper
        }
      )
      registrar.register(factory, withId: "alhubaishi_store/webview")
    }

    return super.application(application, didFinishLaunchingWithOptions: launchOptions)
  }
}

final class StoreWKWebViewFactory: NSObject, FlutterPlatformViewFactory {
  private let channel: FlutterMethodChannel
  private let onAttach: (StoreWKWebViewWrapper) -> Void

  init(channel: FlutterMethodChannel, onAttach: @escaping (StoreWKWebViewWrapper) -> Void) {
    self.channel = channel
    self.onAttach = onAttach
    super.init()
  }

  func createArgsCodec() -> FlutterMessageCodec & NSObjectProtocol {
    return FlutterStandardMessageCodec.sharedInstance()
  }

  func create(withFrame frame: CGRect, viewIdentifier viewId: Int64, arguments args: Any?) -> FlutterPlatformView {
    let params = args as? [String: Any]
    let initialUrl = params?["initialUrl"] as? String ?? ""
    let wrapper = StoreWKWebViewWrapper(frame: frame, channel: channel, initialUrl: initialUrl)
    onAttach(wrapper)
    return wrapper
  }
}

final class StoreWKWebViewWrapper: NSObject, FlutterPlatformView, WKNavigationDelegate {
  private let webView: WKWebView
  private let channel: FlutterMethodChannel
  private var activeStoreHost: String
  private var progressObserver: NSKeyValueObservation?

  init(frame: CGRect, channel: FlutterMethodChannel, initialUrl: String) {
    self.channel = channel
    self.activeStoreHost = URL(string: initialUrl)?.host?.lowercased() ?? ""

    let config = WKWebViewConfiguration()
    config.allowsInlineMediaPlayback = true
    if #available(iOS 10.0, *) {
      config.mediaTypesRequiringUserActionForPlayback = []
    }
    self.webView = WKWebView(frame: frame, configuration: config)
    super.init()

    self.webView.navigationDelegate = self
    self.webView.backgroundColor = UIColor(red: 1.0, green: 0.984, blue: 0.922, alpha: 1.0)
    self.webView.allowsBackForwardNavigationGestures = true

    self.progressObserver = self.webView.observe(\.estimatedProgress, options: [.new]) { [weak self] wv, _ in
      let pct = Int((wv.estimatedProgress * 100.0).rounded())
      self?.channel.invokeMethod("onProgress", arguments: ["progress": pct])
    }

    if let url = URL(string: initialUrl), !initialUrl.isEmpty {
      self.webView.load(URLRequest(url: url))
    }
  }

  deinit {
    progressObserver?.invalidate()
  }

  func view() -> UIView {
    return webView
  }

  func canGoBack() -> Bool {
    return webView.canGoBack
  }

  func goBack() {
    if webView.canGoBack {
      webView.goBack()
    }
  }

  func loadUrl(_ urlStr: String) {
    if let url = URL(string: urlStr) {
      activeStoreHost = url.host?.lowercased() ?? activeStoreHost
      webView.load(URLRequest(url: url))
    }
  }

  func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
    channel.invokeMethod("onPageStarted", arguments: ["url": webView.url?.absoluteString ?? ""])
  }

  func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
    channel.invokeMethod("onPageFinished", arguments: ["url": webView.url?.absoluteString ?? ""])
  }

  func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
    channel.invokeMethod("onError", arguments: ["message": error.localizedDescription])
  }

  func webView(
    _ webView: WKWebView,
    decidePolicyFor navigationAction: WKNavigationAction,
    decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
  ) {
    guard let url = navigationAction.request.url else {
      decisionHandler(.allow)
      return
    }
    if isExternalUrl(url) {
      UIApplication.shared.open(url, options: [:], completionHandler: nil)
      decisionHandler(.cancel)
      return
    }
    decisionHandler(.allow)
  }

  private func isExternalUrl(_ url: URL) -> Bool {
    let scheme = url.scheme?.lowercased() ?? ""
    if scheme != "http" && scheme != "https" {
      return true
    }
    let host = url.host?.lowercased() ?? ""
    if host.isEmpty || host == activeStoreHost {
      return false
    }
    let socialHosts = [
      "wa.me", "api.whatsapp.com", "whatsapp.com",
      "facebook.com", "fb.com", "instagram.com",
      "tiktok.com", "t.me", "telegram.me", "youtube.com", "youtu.be"
    ]
    return socialHosts.contains { host == $0 || host.hasSuffix("." + $0) }
  }
}
