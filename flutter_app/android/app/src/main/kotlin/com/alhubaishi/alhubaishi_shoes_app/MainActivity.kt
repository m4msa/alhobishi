package com.alhubaishi.alhubaishi_shoes_app

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.content.res.AssetFileDescriptor
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.view.View
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import io.flutter.plugin.common.StandardMessageCodec
import io.flutter.plugin.platform.PlatformView
import io.flutter.plugin.platform.PlatformViewFactory
import java.io.ByteArrayInputStream
import java.io.FilterInputStream
import java.io.InputStream

class MainActivity : FlutterActivity() {
    companion object {
        const val VIEW_TYPE = "alhubaishi_store/webview"
        const val CHANNEL_NAME = "alhubaishi_store/bridge"
        const val FILE_CHOOSER_REQUEST = 4091
    }

    private var methodChannel: MethodChannel? = null
    private var activeWebView: StoreAndroidWebView? = null
    private var filePathCallback: ValueCallback<Array<Uri>>? = null

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)

        val channel = MethodChannel(flutterEngine.dartExecutor.binaryMessenger, CHANNEL_NAME)
        methodChannel = channel

        channel.setMethodCallHandler { call, result ->
            when (call.method) {
                "canGoBack" -> {
                    result.success(activeWebView?.canGoBack() == true)
                }
                "goBack" -> {
                    activeWebView?.goBack()
                    result.success(true)
                }
                "loadUrl" -> {
                    val url = call.argument<String>("url") ?: ""
                    if (url.isNotEmpty()) {
                        activeWebView?.loadUrl(url)
                    }
                    result.success(true)
                }
                "openExternal" -> {
                    val url = call.argument<String>("url") ?: ""
                    val opened = openExternalUrl(url)
                    result.success(opened)
                }
                else -> result.notImplemented()
            }
        }

        flutterEngine.platformViewsController.registry.registerViewFactory(
            VIEW_TYPE,
            object : PlatformViewFactory(StandardMessageCodec.INSTANCE) {
                override fun create(context: Context, viewId: Int, args: Any?): PlatformView {
                    @Suppress("UNCHECKED_CAST")
                    val params = args as? Map<String, Any?>
                    val initialUrl = params?.get("initialUrl") as? String ?: ""
                    val storeView = StoreAndroidWebView(
                        context = this@MainActivity,
                        channel = channel,
                        initialUrl = initialUrl,
                        onOpenExternal = { externalUri -> openExternalUrl(externalUri.toString()) },
                        onLaunchFileChooser = { callback, intent ->
                            filePathCallback?.onReceiveValue(null)
                            filePathCallback = callback
                            try {
                                startActivityForResult(intent, FILE_CHOOSER_REQUEST)
                            } catch (_: Exception) {
                                filePathCallback?.onReceiveValue(null)
                                filePathCallback = null
                            }
                        }
                    )
                    activeWebView = storeView
                    return storeView
                }
            }
        )
    }

    private fun openExternalUrl(rawUrl: String): Boolean {
        if (rawUrl.isBlank()) return false
        return try {
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(rawUrl)).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            startActivity(intent)
            true
        } catch (_: Exception) {
            false
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == FILE_CHOOSER_REQUEST) {
            val cb = filePathCallback
            filePathCallback = null
            if (cb != null) {
                val results: Array<Uri>? = if (resultCode == Activity.RESULT_OK && data != null) {
                    val uri = data.data
                    if (uri != null) arrayOf(uri) else null
                } else {
                    null
                }
                cb.onReceiveValue(results)
            }
            return
        }
        super.onActivityResult(requestCode, resultCode, data)
    }

    override fun onDestroy() {
        filePathCallback?.onReceiveValue(null)
        filePathCallback = null
        activeWebView?.dispose()
        activeWebView = null
        methodChannel?.setMethodCallHandler(null)
        super.onDestroy()
    }
}

private class StoreAndroidWebView(
    private val context: Context,
    private val channel: MethodChannel,
    initialUrl: String,
    private val onOpenExternal: (Uri) -> Boolean,
    private val onLaunchFileChooser: (ValueCallback<Array<Uri>>, Intent) -> Unit
) : PlatformView {

    companion object {
        private const val LOCAL_APP_HOST = "appassets.androidplatform.net"
        private val API_ASSET_MAP = mapOf(
            "/api/health" to "www/api/health.json",
            "/api/products" to "www/api/products.json",
            "/api/categories" to "www/api/categories.json",
            "/api/settings" to "www/api/settings.json",
            "/api/reviews" to "www/api/reviews.json",
            "/api/auth/providers" to "www/api/auth-providers.json"
        )
    }

    private var activeStoreHost: String = Uri.parse(initialUrl).host?.lowercase() ?: ""
    private val webView: WebView = WebView(context).apply {
        setBackgroundColor(Color.parseColor("#FFFBEB"))
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.mediaPlaybackRequiresUserGesture = false
        settings.allowFileAccess = true
        settings.loadWithOverviewMode = true
        settings.useWideViewPort = true
        settings.setSupportZoom(false)
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE

        webChromeClient = object : WebChromeClient() {
            override fun onProgressChanged(view: WebView?, newProgress: Int) {
                channel.invokeMethod("onProgress", mapOf("progress" to newProgress))
            }

            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                if (filePathCallback == null) return false
                val intent = fileChooserParams?.createIntent() ?: Intent(Intent.ACTION_GET_CONTENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = "image/*"
                }
                onLaunchFileChooser(filePathCallback, intent)
                return true
            }
        }

        webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView?,
                request: WebResourceRequest?
            ): WebResourceResponse? {
                val uri = request?.url ?: return null
                if (!uri.host.equals(LOCAL_APP_HOST, ignoreCase = true)) {
                    return null
                }
                return serveStandaloneRequest(uri, request)
            }

            override fun onPageStarted(view: WebView?, url: String?, favicon: android.graphics.Bitmap?) {
                channel.invokeMethod("onPageStarted", mapOf("url" to (url ?: "")))
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                channel.invokeMethod("onPageFinished", mapOf("url" to (url ?: "")))
            }

            override fun onReceivedError(
                view: WebView?,
                request: WebResourceRequest?,
                error: WebResourceError?
            ) {
                if (request?.isForMainFrame == true) {
                    val desc = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        error?.description?.toString() ?: ""
                    } else {
                        ""
                    }
                    channel.invokeMethod("onError", mapOf("message" to desc))
                }
            }

            override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean {
                val uri = request?.url ?: return false
                if (isExternalUri(uri)) {
                    onOpenExternal(uri)
                    return true
                }
                return false
            }
        }

        if (initialUrl.isNotEmpty()) {
            loadUrl(initialUrl)
        }
    }

    private fun baseCorsHeaders(): MutableMap<String, String> = mutableMapOf(
        "Access-Control-Allow-Origin" to "*",
        "Cache-Control" to "no-cache"
    )

    private fun serveStandaloneRequest(uri: Uri, request: WebResourceRequest): WebResourceResponse {
        val rawPath = uri.path ?: "/"
        val apiPath = if (rawPath.length > 1) rawPath.trimEnd('/') else rawPath

        if (apiPath == "/api/realtime-stream") {
            return WebResourceResponse(
                "text/event-stream",
                "utf-8",
                204,
                "No Content",
                baseCorsHeaders(),
                ByteArrayInputStream(ByteArray(0))
            )
        }

        API_ASSET_MAP[apiPath]?.let { jsonAsset ->
            return openAssetResponse(jsonAsset, request)
        }

        if (apiPath.startsWith("/api/")) {
            val payload = """{"error":"Standalone demo mode"}""".toByteArray(Charsets.UTF_8)
            return WebResourceResponse(
                "application/json",
                "utf-8",
                404,
                "Not Found",
                baseCorsHeaders(),
                ByteArrayInputStream(payload)
            )
        }

        val relPath = rawPath.trimStart('/')
        if (relPath.contains("..")) {
            return notFoundResponse()
        }

        val candidate = if (relPath.isEmpty()) "www/index.html" else "www/$relPath"
        return if (assetExists(candidate)) {
            openAssetResponse(candidate, request)
        } else if (!relPath.substringAfterLast('/').contains('.')) {
            openAssetResponse("www/index.html", request)
        } else {
            notFoundResponse()
        }
    }

    private fun assetExists(assetPath: String): Boolean {
        return try {
            context.assets.open(assetPath).use { true }
        } catch (_: Exception) {
            false
        }
    }

    private fun openAssetResponse(assetPath: String, request: WebResourceRequest): WebResourceResponse {
        val (mimeType, encoding) = mimeAndEncoding(assetPath)
        val headers = baseCorsHeaders()
        val rangeHeader = request.requestHeaders?.entries
            ?.firstOrNull { it.key.equals("Range", ignoreCase = true) }
            ?.value

        try {
            val afd = context.assets.openFd(assetPath)
            val totalLength = afd.length
            if (totalLength >= 0) {
                headers["Accept-Ranges"] = "bytes"
                if (rangeHeader != null && rangeHeader.startsWith("bytes=")) {
                    val (start, end) = parseByteRange(rangeHeader, totalLength)
                    val contentLength = (end - start + 1).coerceAtLeast(0L)
                    val stream = afd.createInputStream()
                    try {
                        skipFully(stream, start)
                    } catch (e: Exception) {
                        stream.close()
                        throw e
                    }
                    headers["Content-Range"] = "bytes $start-$end/$totalLength"
                    headers["Content-Length"] = contentLength.toString()
                    return WebResourceResponse(
                        mimeType,
                        encoding,
                        206,
                        "Partial Content",
                        headers,
                        BoundedAssetInputStream(stream, afd, contentLength)
                    )
                }
                headers["Content-Length"] = totalLength.toString()
                return WebResourceResponse(
                    mimeType,
                    encoding,
                    200,
                    "OK",
                    headers,
                    BoundedAssetInputStream(afd.createInputStream(), afd, totalLength)
                )
            }
            afd.close()
        } catch (_: Exception) {
            // Compressed assets (HTML/JS/CSS/JSON) fall back to standard AssetManager stream.
        }

        return try {
            val stream = context.assets.open(assetPath)
            WebResourceResponse(mimeType, encoding, 200, "OK", headers, stream)
        } catch (_: Exception) {
            notFoundResponse()
        }
    }

    private fun parseByteRange(rangeHeader: String, totalLength: Long): Pair<Long, Long> {
        val spec = rangeHeader.removePrefix("bytes=").substringBefore(",").trim()
        val dashIdx = spec.indexOf('-')
        if (dashIdx < 0 || totalLength <= 0) {
            return 0L to (totalLength - 1).coerceAtLeast(0L)
        }
        val startStr = spec.substring(0, dashIdx).trim()
        val endStr = spec.substring(dashIdx + 1).trim()

        val start: Long
        var end: Long
        if (startStr.isEmpty()) {
            val suffixLen = endStr.toLongOrNull() ?: totalLength
            start = (totalLength - suffixLen).coerceAtLeast(0L)
            end = totalLength - 1
        } else {
            start = (startStr.toLongOrNull() ?: 0L).coerceIn(0L, totalLength - 1)
            end = endStr.toLongOrNull() ?: (totalLength - 1)
            if (end >= totalLength) end = totalLength - 1
            if (end < start) end = start
        }
        return start to end
    }

    private fun skipFully(stream: InputStream, bytesToSkip: Long) {
        var remaining = bytesToSkip
        while (remaining > 0) {
            val skipped = stream.skip(remaining)
            if (skipped > 0) {
                remaining -= skipped
            } else {
                if (stream.read() == -1) break
                remaining--
            }
        }
    }

    private fun notFoundResponse(): WebResourceResponse = WebResourceResponse(
        "text/plain",
        "utf-8",
        404,
        "Not Found",
        baseCorsHeaders(),
        ByteArrayInputStream(ByteArray(0))
    )

    private fun mimeAndEncoding(assetPath: String): Pair<String, String?> {
        return when (assetPath.substringAfterLast('.', "").lowercase()) {
            "html", "htm" -> "text/html" to "utf-8"
            "js", "mjs" -> "application/javascript" to "utf-8"
            "css" -> "text/css" to "utf-8"
            "json" -> "application/json" to "utf-8"
            "svg" -> "image/svg+xml" to "utf-8"
            "txt" -> "text/plain" to "utf-8"
            "xml" -> "application/xml" to "utf-8"
            "png" -> "image/png" to null
            "jpg", "jpeg" -> "image/jpeg" to null
            "webp" -> "image/webp" to null
            "gif" -> "image/gif" to null
            "ico" -> "image/x-icon" to null
            "mp4" -> "video/mp4" to null
            "webm" -> "video/webm" to null
            "woff2" -> "font/woff2" to null
            "woff" -> "font/woff" to null
            "ttf" -> "font/ttf" to null
            else -> "application/octet-stream" to null
        }
    }

    private class BoundedAssetInputStream(
        inner: InputStream,
        private val afd: AssetFileDescriptor,
        private var remaining: Long
    ) : FilterInputStream(inner) {
        override fun read(): Int {
            if (remaining <= 0) return -1
            val b = super.read()
            if (b != -1) remaining--
            return b
        }

        override fun read(b: ByteArray, off: Int, len: Int): Int {
            if (remaining <= 0) return -1
            val maxRead = minOf(len.toLong(), remaining).toInt()
            val count = super.read(b, off, maxRead)
            if (count > 0) remaining -= count
            return count
        }

        override fun close() {
            try {
                super.close()
            } finally {
                try {
                    afd.close()
                } catch (_: Exception) {}
            }
        }
    }

    private fun isExternalUri(uri: Uri): Boolean {
        val scheme = uri.scheme?.lowercase() ?: ""
        if (scheme != "http" && scheme != "https") {
            return true
        }
        val host = uri.host?.lowercase() ?: return false
        if (host == activeStoreHost) return false

        val socialHosts = listOf(
            "wa.me", "api.whatsapp.com", "whatsapp.com",
            "facebook.com", "fb.com", "instagram.com",
            "tiktok.com", "t.me", "telegram.me", "youtube.com", "youtu.be"
        )
        return socialHosts.any { host == it || host.endsWith(".$it") }
    }

    fun canGoBack(): Boolean = webView.canGoBack()
    fun goBack() {
        if (webView.canGoBack()) webView.goBack()
    }
    fun loadUrl(url: String) {
        activeStoreHost = Uri.parse(url).host?.lowercase() ?: activeStoreHost
        webView.loadUrl(url)
    }

    override fun getView(): View = webView

    override fun dispose() {
        webView.stopLoading()
        webView.destroy()
    }
}
