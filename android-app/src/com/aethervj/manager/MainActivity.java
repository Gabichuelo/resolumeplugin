package com.aethervj.manager;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkRequest;
import android.net.Uri;
import android.net.wifi.ScanResult;
import android.net.wifi.WifiConfiguration;
import android.net.wifi.WifiInfo;
import android.net.wifi.WifiManager;
import android.net.wifi.WifiNetworkSpecifier;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.text.InputType;
import android.text.TextUtils;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JsResult;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.URL;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Enumeration;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class MainActivity extends Activity {

    private static final String PREFS_NAME = "aether_vj_manager_prefs";
    private static final String KEY_SAVED_LIST = "saved_minipcs_v1";
    private static final String KEY_LAST_ENTRY = "last_minipc_v1";
    private static final String DEFAULT_HOTSPOT_PASS = "aethervj2026";
    private static final String ACTION_INSTALL_APK_RESULT = "com.aethervj.manager.INSTALL_APK_RESULT";
    private static final String GITHUB_MANIFEST_URL = "https://raw.githubusercontent.com/Gabichuelo/resolumeplugin/main/android-app/AndroidManifest.xml";
    private static final String GITHUB_APK_URL = "https://raw.githubusercontent.com/Gabichuelo/resolumeplugin/main/AETHER-VJ-Manager.apk";
    private static final int REQ_LOCATION_PERMS = 1001;
    private static final int REQ_FILE_CHOOSER = 1002;

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private SharedPreferences prefs;
    private WifiManager wifiManager;
    private WifiManager.WifiLock wifiLock;
    private ConnectivityManager connectivityManager;
    private ConnectivityManager.NetworkCallback activeHotspotCallback;
    private ConnectivityManager.NetworkCallback passiveWifiCallback;
    private volatile Network currentSystemWifiNetwork;
    private volatile Network activeSpecifierNetwork;

    // UI raiz: gestor vs mando webview
    private LinearLayout managerContainer;
    private LinearLayout webContainer;
    private LinearLayout lastUsedCardWrap;
    private LinearLayout lanListLayout;
    private LinearLayout wifiListLayout;
    private LinearLayout savedListLayout;
    private TextView statusBanner;
    private TextView updateBanner;
    private CheckBox chkShowAllWifi;

    // Auto-actualización de la APK
    private volatile int availableApkVersionCode = 0;
    private volatile String availableApkVersionName = "";
    private volatile String availableApkUrl = "";
    private volatile String availableApkSource = "";
    private volatile boolean availableApkUseWifi = false;
    private String pendingInstallApkUrl = null;
    private boolean pendingInstallUseWifi = false;
    private volatile boolean downloadingApk = false;

    // WebView
    private WebView webView;
    private TextView webTitleText;
    private Button btnSwitchApp;
    private String activeName = "";
    private String activeHost = "";
    private String activeVisualUrl = "";
    private String activeVisualFallbackUrl = "";
    private String activeBaseUrl = "";
    private String activeFallbackUrl = "";
    private boolean showingLightsFull = false;
    private boolean fallbackTried = false;
    private ValueCallback<Uri[]> filePathCallback;

    // Estado de escaneo
    private boolean showAllWifi = false;
    private boolean scanningLan = false;
    private boolean wifiReceiverRegistered = false;
    private final Map<String, WifiFound> foundWifiMap = new LinkedHashMap<>();
    private final List<DiscoveredHost> foundLanList = new ArrayList<>();

    private static class WifiFound {
        String ssid;
        int level;
    }

    private static class DiscoveredHost {
        String name;
        String url;
        String fallbackUrl;
        String detail;
        boolean isHotspot;
    }

    private final BroadcastReceiver wifiScanReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            readWifiScanResults();
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        wifiManager = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
        connectivityManager = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);

        buildUi();
        renderSavedList();
        renderLastUsedCard();
        registerWifiReceiver();
        registerPassiveWifiCallback();
        refreshAllScans();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (pendingInstallApkUrl != null && !downloadingApk) {
            if (Build.VERSION.SDK_INT < 26 || getPackageManager().canRequestPackageInstalls()) {
                String url = pendingInstallApkUrl;
                boolean useWifi = pendingInstallUseWifi;
                pendingInstallApkUrl = null;
                startApkDownloadAndInstall(url, useWifi);
            }
        }
        if (webContainer != null && webContainer.getVisibility() == View.VISIBLE) {
            ensureBoundToWifiNetwork();
            acquireWifiLock();
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        if (intent != null && ACTION_INSTALL_APK_RESULT.equals(intent.getAction())) {
            int status = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, -1);
            if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
                Intent confirm = intent.getParcelableExtra(Intent.EXTRA_INTENT);
                if (confirm != null) {
                    try {
                        startActivity(confirm);
                    } catch (Exception e) {
                        Toast.makeText(this, "No se pudo abrir el instalador: " + e.getMessage(), Toast.LENGTH_LONG).show();
                    }
                }
            } else if (status == PackageInstaller.STATUS_SUCCESS) {
                Toast.makeText(this, "✅ AETHER-VJ actualizada correctamente", Toast.LENGTH_LONG).show();
            } else {
                String msg = intent.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE);
                Toast.makeText(this, "❌ Error instalando actualización: " + (msg != null ? msg : ("código " + status)), Toast.LENGTH_LONG).show();
            }
        }
    }

    @Override
    protected void onDestroy() {
        if (wifiReceiverRegistered) {
            try {
                unregisterReceiver(wifiScanReceiver);
            } catch (Exception ignored) {
            }
            wifiReceiverRegistered = false;
        }
        unregisterPassiveWifiCallback();
        releaseWifiLock();
        unbindProcessNetwork();
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (webContainer.getVisibility() == View.VISIBLE) {
            if (webView != null && webView.canGoBack()) {
                webView.goBack();
            } else {
                showManagerScreen();
            }
            return;
        }
        super.onBackPressed();
    }

    // ==================== CONSTRUCCIÓN DE UI NATIVA ====================

    private int dp(int v) {
        return Math.round(TypedValue.applyDimension(
                TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    private GradientDrawable boxBg(int fillColor, int strokeColor, int radiusDp) {
        GradientDrawable d = new GradientDrawable();
        d.setColor(fillColor);
        d.setCornerRadius(dp(radiusDp));
        if (strokeColor != 0) {
            d.setStroke(dp(1), strokeColor);
        }
        return d;
    }

    private Button makeBtn(String label, int fillColor, int textColor, int strokeColor) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setTextColor(textColor);
        b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        b.setBackground(boxBg(fillColor, strokeColor, 8));
        b.setPadding(dp(12), dp(8), dp(12), dp(8));
        b.setMinWidth(0);
        b.setMinimumWidth(0);
        b.setMinHeight(dp(40));
        b.setMinimumHeight(dp(40));
        return b;
    }

    private Button makeTopActionBtn(String label, int fillColor, int textColor, int strokeColor, boolean hasRightGap, View.OnClickListener onClick) {
        Button b = makeBtn(label, fillColor, textColor, strokeColor);
        b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        b.setSingleLine(true);
        b.setMinHeight(dp(36));
        b.setMinimumHeight(dp(36));
        b.setPadding(dp(4), dp(6), dp(4), dp(6));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        if (hasRightGap) lp.rightMargin = dp(4);
        b.setLayoutParams(lp);
        b.setOnClickListener(onClick);
        return b;
    }

    private TextView makeSectionHeader(String title) {
        TextView tv = new TextView(this);
        tv.setText(title);
        tv.setTextColor(Color.parseColor("#00E5FF"));
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        tv.setTypeface(Typeface.DEFAULT_BOLD);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(14);
        lp.bottomMargin = dp(6);
        tv.setLayoutParams(lp);
        return tv;
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void buildUi() {
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#060910"));

        // ---------- PANTALLA 1: GESTOR DE MINI-PCs ----------
        managerContainer = new LinearLayout(this);
        managerContainer.setOrientation(LinearLayout.VERTICAL);

        // Cabecera en 2 filas compactas (evita que los botones aplasten el título en vertical)
        LinearLayout topBar = new LinearLayout(this);
        topBar.setOrientation(LinearLayout.VERTICAL);
        topBar.setBackgroundColor(Color.parseColor("#0B111E"));
        topBar.setPadding(dp(12), dp(10), dp(12), dp(10));

        LinearLayout titleRow = new LinearLayout(this);
        titleRow.setOrientation(LinearLayout.HORIZONTAL);
        titleRow.setGravity(Gravity.CENTER_VERTICAL);

        TextView appTitle = new TextView(this);
        appTitle.setText("AETHER-VJ");
        appTitle.setTextColor(Color.parseColor("#00E5FF"));
        appTitle.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
        appTitle.setTypeface(Typeface.DEFAULT_BOLD);
        appTitle.setSingleLine(true);
        appTitle.setEllipsize(TextUtils.TruncateAt.END);
        titleRow.addView(appTitle);

        TextView appSub = new TextView(this);
        appSub.setText("v" + getInstalledVersionName() + " · Hotspot / Red Local");
        appSub.setTextColor(Color.parseColor("#94A3B8"));
        appSub.setTextSize(TypedValue.COMPLEX_UNIT_SP, 11);
        appSub.setSingleLine(true);
        appSub.setEllipsize(TextUtils.TruncateAt.END);
        appSub.setGravity(Gravity.END);
        LinearLayout.LayoutParams subLp = new LinearLayout.LayoutParams(
                0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        subLp.leftMargin = dp(8);
        appSub.setLayoutParams(subLp);
        titleRow.addView(appSub);
        topBar.addView(titleRow);

        LinearLayout actionsRow = new LinearLayout(this);
        actionsRow.setOrientation(LinearLayout.HORIZONTAL);
        actionsRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams actLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        actLp.topMargin = dp(8);
        actionsRow.setLayoutParams(actLp);

        actionsRow.addView(makeTopActionBtn(
                "🔄 Buscar", Color.parseColor("#132A3E"), Color.parseColor("#00E5FF"),
                Color.parseColor("#00E5FF"), true, v -> refreshAllScans()));
        actionsRow.addView(makeTopActionBtn(
                "⚙️ Wi-Fi", Color.parseColor("#1E293B"), Color.parseColor("#CBD5E1"),
                Color.parseColor("#475569"), true, v -> {
                    try {
                        startActivity(new Intent(Settings.ACTION_WIFI_SETTINGS));
                    } catch (Exception e) {
                        Toast.makeText(MainActivity.this, "Abre Ajustes -> Wi-Fi manualmente", Toast.LENGTH_SHORT).show();
                    }
                }));
        actionsRow.addView(makeTopActionBtn(
                "⬆️ App", Color.parseColor("#14532D"), Color.parseColor("#BBF7D0"),
                Color.parseColor("#22C55E"), true, v -> showApkUpdateDialog()));
        actionsRow.addView(makeTopActionBtn(
                "➕ IP", Color.parseColor("#1E293B"), Color.WHITE,
                Color.parseColor("#475569"), false, v -> showAddManualDialog()));

        topBar.addView(actionsRow);
        managerContainer.addView(topBar);

        // Barra de estado
        statusBanner = new TextView(this);
        statusBanner.setText("Buscando redes AETHER y Mini-PCs...");
        statusBanner.setTextColor(Color.parseColor("#E2E8F0"));
        statusBanner.setBackgroundColor(Color.parseColor("#0F172A"));
        statusBanner.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        statusBanner.setPadding(dp(14), dp(8), dp(14), dp(8));
        managerContainer.addView(statusBanner);

        // Aviso táctil cuando hay nueva versión de la APK disponible
        updateBanner = new TextView(this);
        updateBanner.setVisibility(View.GONE);
        updateBanner.setTextColor(Color.parseColor("#BBF7D0"));
        updateBanner.setBackgroundColor(Color.parseColor("#14532D"));
        updateBanner.setTypeface(Typeface.DEFAULT_BOLD);
        updateBanner.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        updateBanner.setPadding(dp(14), dp(8), dp(14), dp(8));
        updateBanner.setOnClickListener(v -> showApkUpdateDialog());
        managerContainer.addView(updateBanner);

        ScrollView scroll = new ScrollView(this);
        scroll.setLayoutParams(new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
        LinearLayout body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);
        body.setPadding(dp(12), dp(8), dp(12), dp(24));

        // Acceso rápido al último Mini-PC
        lastUsedCardWrap = new LinearLayout(this);
        lastUsedCardWrap.setOrientation(LinearLayout.VERTICAL);
        body.addView(lastUsedCardWrap);

        // Mini-PCs en la red actual
        body.addView(makeSectionHeader("🌐 CONECTADOS AHORA EN TU RED / HOTSPOT"));
        lanListLayout = new LinearLayout(this);
        lanListLayout.setOrientation(LinearLayout.VERTICAL);
        body.addView(lanListLayout);

        // Redes Wi-Fi AETHER cercanas
        body.addView(makeSectionHeader("📡 REDES WI-FI DE MINI-PCs (HOTSPOT)"));
        chkShowAllWifi = new CheckBox(this);
        chkShowAllWifi.setText("Mostrar todas las redes Wi-Fi (si cambiaste el nombre)");
        chkShowAllWifi.setTextColor(Color.parseColor("#CBD5E1"));
        chkShowAllWifi.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        chkShowAllWifi.setOnCheckedChangeListener((buttonView, isChecked) -> {
            showAllWifi = isChecked;
            renderWifiList();
        });
        body.addView(chkShowAllWifi);

        wifiListLayout = new LinearLayout(this);
        wifiListLayout.setOrientation(LinearLayout.VERTICAL);
        body.addView(wifiListLayout);

        // Mini-PCs Guardados
        body.addView(makeSectionHeader("⭐ MINI-PCs GUARDADOS"));
        savedListLayout = new LinearLayout(this);
        savedListLayout.setOrientation(LinearLayout.VERTICAL);
        body.addView(savedListLayout);

        scroll.addView(body);
        managerContainer.addView(scroll);
        root.addView(managerContainer);

        // ---------- PANTALLA 2: MANDO REMOTO WEBVIEW ----------
        webContainer = new LinearLayout(this);
        webContainer.setOrientation(LinearLayout.VERTICAL);
        webContainer.setVisibility(View.GONE);

        LinearLayout webBar = new LinearLayout(this);
        webBar.setOrientation(LinearLayout.HORIZONTAL);
        webBar.setGravity(Gravity.CENTER_VERTICAL);
        webBar.setBackgroundColor(Color.parseColor("#0B111E"));
        webBar.setPadding(dp(8), dp(6), dp(8), dp(6));

        Button btnBack = makeBtn("⬅ PCs", Color.parseColor("#1E293B"), Color.parseColor("#00E5FF"), Color.parseColor("#334155"));
        btnBack.setMinHeight(dp(34));
        btnBack.setMinimumHeight(dp(34));
        btnBack.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        btnBack.setPadding(dp(8), dp(4), dp(8), dp(4));
        btnBack.setOnClickListener(v -> showManagerScreen());
        webBar.addView(btnBack);

        webTitleText = new TextView(this);
        webTitleText.setText("Mando Remoto");
        webTitleText.setTextColor(Color.WHITE);
        webTitleText.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        webTitleText.setTypeface(Typeface.DEFAULT_BOLD);
        webTitleText.setSingleLine(true);
        webTitleText.setEllipsize(TextUtils.TruncateAt.END);
        webTitleText.setPadding(dp(8), 0, dp(8), 0);
        webTitleText.setLayoutParams(new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        webBar.addView(webTitleText);

        btnSwitchApp = makeBtn("💡 LUCES", Color.parseColor("#3B2606"), Color.parseColor("#FBBF24"), Color.parseColor("#F59E0B"));
        btnSwitchApp.setMinHeight(dp(34));
        btnSwitchApp.setMinimumHeight(dp(34));
        btnSwitchApp.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        btnSwitchApp.setPadding(dp(8), dp(4), dp(8), dp(4));
        LinearLayout.LayoutParams bSwLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        bSwLp.rightMargin = dp(6);
        btnSwitchApp.setLayoutParams(bSwLp);
        btnSwitchApp.setOnClickListener(v -> {
            if (showingLightsFull) {
                openVisualsForActiveHost();
            } else {
                openLightsFullForActiveHost();
            }
        });
        webBar.addView(btnSwitchApp);

        Button btnReload = makeBtn("🔄", Color.parseColor("#1E293B"), Color.WHITE, Color.parseColor("#334155"));
        btnReload.setMinHeight(dp(34));
        btnReload.setMinimumHeight(dp(34));
        btnReload.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        btnReload.setPadding(dp(8), dp(4), dp(8), dp(4));
        btnReload.setOnClickListener(v -> {
            ensureBoundToWifiNetwork();
            if (webView != null) webView.reload();
        });
        webBar.addView(btnReload);
        webContainer.addView(webBar);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#070A10"));
        webView.setLayoutParams(new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request != null && request.getUrl() != null) {
                    String scheme = request.getUrl().getScheme();
                    if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme)) {
                        return false;
                    }
                }
                return super.shouldOverrideUrlLoading(view, request);
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request == null || !request.isForMainFrame()) return;
                if (!fallbackTried
                        && activeFallbackUrl != null && !activeFallbackUrl.isEmpty()
                        && !activeFallbackUrl.equals(activeBaseUrl)) {
                    fallbackTried = true;
                    mainHandler.post(() -> {
                        ensureBoundToWifiNetwork();
                        webView.loadUrl(activeFallbackUrl);
                    });
                } else if (showingLightsFull) {
                    mainHandler.post(() -> Toast.makeText(
                            MainActivity.this,
                            "No responde GrandDas en :5175. Comprueba que la consola de luces esté abierta.",
                            Toast.LENGTH_LONG).show());
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsAlert(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle("AETHER-VJ")
                        .setMessage(message)
                        .setPositiveButton("OK", (d, w) -> result.confirm())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }

            @Override
            public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle("AETHER-VJ")
                        .setMessage(message)
                        .setPositiveButton("Sí", (d, w) -> result.confirm())
                        .setNegativeButton("Cancelar", (d, w) -> result.cancel())
                        .setOnCancelListener(d -> result.cancel())
                        .show();
                return true;
            }

            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");
                if (!showingLightsFull) {
                    intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"image/*", "video/*"});
                }
                intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try {
                    String chooserTitle = showingLightsFull
                            ? "Elegir archivo para GrandDas"
                            : "Elegir fotos, logos o vídeos";
                    startActivityForResult(Intent.createChooser(intent, chooserTitle), REQ_FILE_CHOOSER);
                } catch (Exception e) {
                    filePathCallback = null;
                    Toast.makeText(MainActivity.this, "No se pudo abrir el selector de archivos", Toast.LENGTH_SHORT).show();
                    return false;
                }
                return true;
            }
        });

        webContainer.addView(webView);
        root.addView(webContainer);

        setContentView(root);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == REQ_FILE_CHOOSER) {
            if (filePathCallback != null) {
                Uri[] results = null;
                if (resultCode == RESULT_OK && data != null) {
                    ClipData clip = data.getClipData();
                    if (clip != null && clip.getItemCount() > 0) {
                        results = new Uri[clip.getItemCount()];
                        for (int i = 0; i < clip.getItemCount(); i++) {
                            results[i] = clip.getItemAt(i).getUri();
                        }
                    } else if (data.getData() != null) {
                        results = new Uri[]{data.getData()};
                    }
                }
                filePathCallback.onReceiveValue(results);
                filePathCallback = null;
            }
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    // ==================== PERMISOS Y ESCANEO WI-FI / LAN ====================

    private void registerWifiReceiver() {
        if (wifiReceiverRegistered) return;
        IntentFilter filter = new IntentFilter(WifiManager.SCAN_RESULTS_AVAILABLE_ACTION);
        if (Build.VERSION.SDK_INT >= 33) {
            registerReceiver(wifiScanReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
        } else {
            registerReceiver(wifiScanReceiver, filter);
        }
        wifiReceiverRegistered = true;
    }

    private boolean hasLocationPermission() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
                || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    private void refreshAllScans() {
        statusBanner.setText("⏳ Buscando redes Wi-Fi AETHER y Mini-PCs en red...");
        scanWifiNetworks();
        scanLanAndHotspot();
    }

    private void scanWifiNetworks() {
        if (wifiManager == null) {
            renderWifiList();
            return;
        }
        if (!hasLocationPermission()) {
            requestPermissions(new String[]{
                    Manifest.permission.ACCESS_FINE_LOCATION,
                    Manifest.permission.ACCESS_COARSE_LOCATION
            }, REQ_LOCATION_PERMS);
            renderWifiList();
            return;
        }
        readWifiScanResults();
        try {
            wifiManager.startScan();
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_LOCATION_PERMS) {
            scanWifiNetworks();
        }
    }

    @SuppressLint("MissingPermission")
    private void readWifiScanResults() {
        if (wifiManager == null || !hasLocationPermission()) {
            renderWifiList();
            return;
        }
        try {
            List<ScanResult> results = wifiManager.getScanResults();
            foundWifiMap.clear();
            if (results != null) {
                for (ScanResult sr : results) {
                    if (sr == null || TextUtils.isEmpty(sr.SSID)) continue;
                    WifiFound existing = foundWifiMap.get(sr.SSID);
                    if (existing == null || sr.level > existing.level) {
                        WifiFound wf = new WifiFound();
                        wf.ssid = sr.SSID;
                        wf.level = sr.level;
                        foundWifiMap.put(sr.SSID, wf);
                    }
                }
            }
        } catch (Exception ignored) {
        }
        renderWifiList();
    }

    private void scanLanAndHotspot() {
        if (scanningLan) return;
        scanningLan = true;
        foundLanList.clear();
        renderLanList();

        ExecutorService pool = Executors.newFixedThreadPool(32);
        List<String> prefixes = new ArrayList<>();
        String wifiSub = getCurrentWifiSubnetPrefix();
        if (wifiSub != null) prefixes.add(wifiSub);

        try {
            Enumeration<NetworkInterface> ifaces = NetworkInterface.getNetworkInterfaces();
            while (ifaces != null && ifaces.hasMoreElements()) {
                NetworkInterface ni = ifaces.nextElement();
                if (!ni.isUp() || ni.isLoopback()) continue;
                Enumeration<InetAddress> addrs = ni.getInetAddresses();
                while (addrs.hasMoreElements()) {
                    InetAddress addr = addrs.nextElement();
                    if (addr instanceof Inet4Address) {
                        String host = addr.getHostAddress();
                        if (host != null && (host.startsWith("192.168.") || host.startsWith("10.") || host.startsWith("172."))) {
                            int dot = host.lastIndexOf('.');
                            if (dot > 0) {
                                String p = host.substring(0, dot + 1);
                                if (!prefixes.contains(p)) prefixes.add(p);
                            }
                        }
                    }
                }
            }
        } catch (Exception ignored) {
        }

        // Siempre comprobar primero el Hotspot directo 10.42.0.1
        pool.submit(() -> probeHost("10.42.0.1", true));

        for (String prefix : prefixes) {
            for (int i = 1; i <= 254; i++) {
                final String ip = prefix + i;
                if ("10.42.0.1".equals(ip)) continue;
                pool.submit(() -> probeHost(ip, false));
            }
        }

        new Thread(() -> {
            pool.shutdown();
            try {
                pool.awaitTermination(4500, TimeUnit.MILLISECONDS);
            } catch (InterruptedException ignored) {
            }
            mainHandler.post(() -> {
                scanningLan = false;
                renderLanList();
                int total = foundLanList.size() + countAetherWifis();
                if (total > 0) {
                    statusBanner.setText("✅ Escaneo listo: " + foundLanList.size() + " en red actual · "
                            + countAetherWifis() + " Wi-Fi AETHER detectada(s).");
                } else {
                    statusBanner.setText("Pulsa 🔄 BUSCAR si acabas de encender un Mini-PC o entra por IP manual.");
                }
            });
        }).start();
    }

    private String getCurrentWifiSubnetPrefix() {
        if (wifiManager == null) return null;
        try {
            WifiInfo info = wifiManager.getConnectionInfo();
            if (info != null && info.getIpAddress() != 0) {
                int ip = info.getIpAddress();
                return String.format(Locale.US, "%d.%d.%d.",
                        (ip & 0xff), ((ip >> 8) & 0xff), ((ip >> 16) & 0xff));
            }
        } catch (Exception ignored) {
        }
        return null;
    }

    private HttpURLConnection openHttpConnection(String urlStr, Network net, int connectMs, int readMs) throws Exception {
        URL targetUrl = new URL(urlStr);
        HttpURLConnection conn = null;
        if (net != null) {
            try {
                conn = (HttpURLConnection) net.openConnection(targetUrl);
            } catch (Exception ignored) {
                conn = (HttpURLConnection) targetUrl.openConnection();
            }
        } else {
            conn = (HttpURLConnection) targetUrl.openConnection();
        }
        conn.setConnectTimeout(connectMs);
        conn.setReadTimeout(readMs);
        conn.setInstanceFollowRedirects(true);
        return conn;
    }

    private String readHttpText(HttpURLConnection conn) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream()));
        StringBuilder sb = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) {
            sb.append(line).append('\n');
        }
        br.close();
        return sb.toString();
    }

    private void recordAvailableApkUpdate(int verCode, String verName, String apkUrl, String source, boolean useWifi) {
        if (verCode <= getInstalledVersionCode()) return;
        if (verCode >= availableApkVersionCode) {
            availableApkVersionCode = verCode;
            availableApkVersionName = TextUtils.isEmpty(verName) ? ("v" + verCode) : verName;
            availableApkUrl = apkUrl;
            availableApkSource = source;
            availableApkUseWifi = useWifi;
            mainHandler.post(() -> {
                if (updateBanner != null) {
                    updateBanner.setText("✨ Nueva APK v" + availableApkVersionName + " en " + availableApkSource + " — Toca aquí para actualizar");
                    updateBanner.setVisibility(View.VISIBLE);
                }
            });
        }
    }

    private void probeHost(String ip, boolean isHotspotIp) {
        int[] ports = isHotspotIp ? new int[]{80, 8080} : new int[]{8080};
        Network wifiNet = findBestWifiNetwork();
        int timeoutMs = isHotspotIp ? 600 : 350;
        for (int port : ports) {
            String basePrefix = port == 80 ? ("http://" + ip) : ("http://" + ip + ":" + port);
            String baseUrl = basePrefix + "/remote.html";
            String[] endpoints = new String[]{"/api/apk-info", "/api/network-info"};
            for (String ep : endpoints) {
                HttpURLConnection conn = null;
                try {
                    conn = openHttpConnection(basePrefix + ep, wifiNet, timeoutMs, timeoutMs + 100);
                    if (conn.getResponseCode() == 200) {
                        JSONObject obj = new JSONObject(readHttpText(conn));
                        if (obj.optBoolean("ok", false)) {
                            if ("/api/apk-info".equals(ep) && obj.optBoolean("apkAvailable", false)) {
                                int remoteVer = obj.optInt("versionCode", 0);
                                String remoteName = obj.optString("versionName", "");
                                String apkPath = obj.optString("apkUrl", "/AETHER-VJ-Manager.apk");
                                recordAvailableApkUpdate(remoteVer, remoteName, basePrefix + apkPath, "Mini-PC (" + ip + ")", true);
                            }

                            DiscoveredHost dh = new DiscoveredHost();
                            dh.isHotspot = isHotspotIp;
                            dh.url = baseUrl;
                            dh.fallbackUrl = "http://" + ip + ":8080/remote.html";
                            String label = obj.optString("hostname", "aether");
                            if (isHotspotIp) {
                                String curSsid = getConnectedWifiSsid();
                                dh.name = !curSsid.isEmpty() ? ("Hotspot " + curSsid) : "Mini-PC Hotspot (10.42.0.1)";
                            } else {
                                dh.name = "Mini-PC (" + ip + ")";
                            }
                            dh.detail = label + " · " + ip + (port == 80 ? "" : ":" + port);
                            synchronized (foundLanList) {
                                boolean dup = false;
                                for (DiscoveredHost ex : foundLanList) {
                                    if (ex.fallbackUrl.equals(dh.fallbackUrl)) {
                                        dup = true;
                                        break;
                                    }
                                }
                                if (!dup) foundLanList.add(dh);
                            }
                            mainHandler.post(this::renderLanList);
                            return;
                        }
                    }
                } catch (Exception ignored) {
                } finally {
                    if (conn != null) conn.disconnect();
                }
            }
        }
    }

    private String getConnectedWifiSsid() {
        if (wifiManager == null || !hasLocationPermission()) return "";
        try {
            WifiInfo info = wifiManager.getConnectionInfo();
            if (info != null && info.getSSID() != null) {
                String s = info.getSSID();
                if (s.startsWith("\"") && s.endsWith("\"") && s.length() >= 2) {
                    s = s.substring(1, s.length() - 1);
                }
                if (!"<unknown ssid>".equalsIgnoreCase(s)) return s;
            }
        } catch (Exception ignored) {
        }
        return "";
    }

    private int countAetherWifis() {
        int c = 0;
        for (WifiFound wf : foundWifiMap.values()) {
            if (wf.ssid.toUpperCase(Locale.ROOT).contains("AETHER")) c++;
        }
        return c;
    }

    // ==================== CONEXIÓN A HOTSPOT & WEBVIEW ====================

    private void registerPassiveWifiCallback() {
        if (connectivityManager == null || passiveWifiCallback != null) return;
        try {
            NetworkRequest req = new NetworkRequest.Builder()
                    .addTransportType(NetworkCapabilities.TRANSPORT_WIFI)
                    .removeCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                    .build();
            passiveWifiCallback = new ConnectivityManager.NetworkCallback() {
                @Override
                public void onAvailable(Network network) {
                    currentSystemWifiNetwork = network;
                    if (webContainer != null && webContainer.getVisibility() == View.VISIBLE
                            && activeSpecifierNetwork == null) {
                        try {
                            connectivityManager.bindProcessToNetwork(network);
                        } catch (Exception ignored) {
                        }
                    }
                }

                @Override
                public void onLost(Network network) {
                    if (network != null && network.equals(currentSystemWifiNetwork)) {
                        currentSystemWifiNetwork = null;
                    }
                }
            };
            connectivityManager.registerNetworkCallback(req, passiveWifiCallback);
        } catch (Exception ignored) {
        }
    }

    private void unregisterPassiveWifiCallback() {
        if (connectivityManager != null && passiveWifiCallback != null) {
            try {
                connectivityManager.unregisterNetworkCallback(passiveWifiCallback);
            } catch (Exception ignored) {
            }
            passiveWifiCallback = null;
        }
        currentSystemWifiNetwork = null;
    }

    private Network findBestWifiNetwork() {
        if (connectivityManager == null) return null;
        if (activeSpecifierNetwork != null) {
            return activeSpecifierNetwork;
        }
        try {
            if (currentSystemWifiNetwork != null) {
                NetworkCapabilities caps = connectivityManager.getNetworkCapabilities(currentSystemWifiNetwork);
                if (caps != null && caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)) {
                    return currentSystemWifiNetwork;
                }
            }
            Network[] all = connectivityManager.getAllNetworks();
            if (all != null) {
                for (Network net : all) {
                    NetworkCapabilities caps = connectivityManager.getNetworkCapabilities(net);
                    if (caps != null && caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)) {
                        currentSystemWifiNetwork = net;
                        return net;
                    }
                }
            }
        } catch (Exception ignored) {
        }
        return null;
    }

    private Network ensureBoundToWifiNetwork() {
        Network net = findBestWifiNetwork();
        if (net != null && connectivityManager != null) {
            try {
                connectivityManager.bindProcessToNetwork(net);
            } catch (Exception ignored) {
            }
        }
        return net;
    }

    private Network findInternetNetwork() {
        if (connectivityManager == null) return null;
        try {
            Network[] all = connectivityManager.getAllNetworks();
            if (all != null) {
                for (Network net : all) {
                    NetworkCapabilities caps = connectivityManager.getNetworkCapabilities(net);
                    if (caps != null
                            && caps.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)
                            && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                            && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)) {
                        return net;
                    }
                }
                for (Network net : all) {
                    NetworkCapabilities caps = connectivityManager.getNetworkCapabilities(net);
                    if (caps != null
                            && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                            && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)) {
                        return net;
                    }
                }
            }
            return connectivityManager.getActiveNetwork();
        } catch (Exception ignored) {
        }
        return null;
    }

    @SuppressWarnings("deprecation")
    private void acquireWifiLock() {
        if (wifiManager == null) return;
        try {
            if (wifiLock == null) {
                int mode = (Build.VERSION.SDK_INT >= 29)
                        ? WifiManager.WIFI_MODE_FULL_LOW_LATENCY
                        : WifiManager.WIFI_MODE_FULL_HIGH_PERF;
                wifiLock = wifiManager.createWifiLock(mode, "AetherVJ:HotspotLock");
                wifiLock.setReferenceCounted(false);
            }
            if (!wifiLock.isHeld()) {
                wifiLock.acquire();
            }
        } catch (Exception ignored) {
        }
    }

    private void releaseWifiLock() {
        if (wifiLock != null) {
            try {
                if (wifiLock.isHeld()) {
                    wifiLock.release();
                }
            } catch (Exception ignored) {
            }
        }
    }

    private void releaseHotspotSpecifier() {
        activeSpecifierNetwork = null;
        if (connectivityManager != null && activeHotspotCallback != null) {
            try {
                connectivityManager.unregisterNetworkCallback(activeHotspotCallback);
            } catch (Exception ignored) {
            }
            activeHotspotCallback = null;
        }
    }

    private void unbindProcessNetwork() {
        releaseHotspotSpecifier();
        if (connectivityManager != null) {
            try {
                connectivityManager.bindProcessToNetwork(null);
            } catch (Exception ignored) {
            }
        }
    }

    private String extractHostFromUrl(String url) {
        if (!TextUtils.isEmpty(url)) {
            try {
                String h = Uri.parse(url).getHost();
                if (!TextUtils.isEmpty(h)) return h;
            } catch (Exception ignored) {
            }
        }
        return "10.42.0.1";
    }

    private boolean isLocalHostUrl(String url) {
        String h = extractHostFromUrl(url).toLowerCase(Locale.ROOT);
        return h.startsWith("10.")
                || h.startsWith("192.168.")
                || h.startsWith("172.")
                || "localhost".equals(h)
                || h.endsWith(".local");
    }

    private void connectToHotspot(String ssid, String pass) {
        connectToHotspot(ssid, pass, false);
    }

    private void connectToHotspot(String ssid, String pass, boolean openLightsFull) {
        final String usePass = TextUtils.isEmpty(pass) ? DEFAULT_HOTSPOT_PASS : pass;
        String connectedSsid = getConnectedWifiSsid();
        if (!TextUtils.isEmpty(connectedSsid) && connectedSsid.equalsIgnoreCase(ssid)) {
            ensureBoundToWifiNetwork();
            acquireWifiLock();
            saveMiniPcEntry(ssid, "hotspot", ssid, usePass, "http://10.42.0.1/remote.html");
            statusBanner.setText("✅ Ya conectado a " + ssid + " (Wi-Fi bloqueada sin cortes)");
            openLanEntryInternal(ssid, "http://10.42.0.1/remote.html", "http://10.42.0.1:8080/remote.html", openLightsFull, false);
            return;
        }

        statusBanner.setText("📡 Conectando a Wi-Fi '" + ssid + "'...");

        if (Build.VERSION.SDK_INT >= 29 && connectivityManager != null) {
            releaseHotspotSpecifier();
            try {
                WifiNetworkSpecifier spec = new WifiNetworkSpecifier.Builder()
                        .setSsid(ssid)
                        .setWpa2Passphrase(usePass)
                        .build();
                NetworkRequest req = new NetworkRequest.Builder()
                        .addTransportType(NetworkCapabilities.TRANSPORT_WIFI)
                        .removeCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                        .setNetworkSpecifier(spec)
                        .build();

                activeHotspotCallback = new ConnectivityManager.NetworkCallback() {
                    @Override
                    public void onAvailable(Network network) {
                        activeSpecifierNetwork = network;
                        try {
                            connectivityManager.bindProcessToNetwork(network);
                        } catch (Exception ignored) {
                        }
                        mainHandler.postDelayed(() -> {
                            acquireWifiLock();
                            saveMiniPcEntry(ssid, "hotspot", ssid, usePass, "http://10.42.0.1/remote.html");
                            statusBanner.setText("✅ Conectado a " + ssid + " (10.42.0.1)");
                            openLanEntryInternal(ssid, "http://10.42.0.1/remote.html", "http://10.42.0.1:8080/remote.html", openLightsFull, false);
                        }, 700);
                    }

                    @Override
                    public void onUnavailable() {
                        activeSpecifierNetwork = null;
                        mainHandler.post(() -> {
                            statusBanner.setText("❌ No se pudo conectar a '" + ssid + "'. Revisa clave (defecto: " + DEFAULT_HOTSPOT_PASS + ") o pulsa 🔑.");
                            Toast.makeText(MainActivity.this, "No conectó con " + ssid, Toast.LENGTH_LONG).show();
                        });
                    }

                    @Override
                    public void onLost(Network network) {
                        activeSpecifierNetwork = null;
                        Network fallback = findBestWifiNetwork();
                        if (fallback != null) {
                            try {
                                connectivityManager.bindProcessToNetwork(fallback);
                                return;
                            } catch (Exception ignored) {
                            }
                        }
                        mainHandler.post(() -> {
                            statusBanner.setText("⚠️ Wi-Fi Hotspot cortada por Android. Pulsa 🔄 o conéctate fijo en ⚙️ Wi-Fi.");
                            Toast.makeText(
                                    MainActivity.this,
                                    "⚠️ Wi-Fi Hotspot cortada por Android. Pulsa 🔄 o conéctate fijo en ⚙️ Wi-Fi",
                                    Toast.LENGTH_LONG).show();
                        });
                    }
                };
                connectivityManager.requestNetwork(req, activeHotspotCallback, 25000);
            } catch (Exception e) {
                statusBanner.setText("❌ Error conectando a Wi-Fi: " + e.getMessage());
            }
        } else {
            // Android 8/9 fallback
            try {
                WifiConfiguration conf = new WifiConfiguration();
                conf.SSID = "\"" + ssid + "\"";
                conf.preSharedKey = "\"" + usePass + "\"";
                int netId = wifiManager.addNetwork(conf);
                if (netId != -1) {
                    wifiManager.disconnect();
                    wifiManager.enableNetwork(netId, true);
                    wifiManager.reconnect();
                    mainHandler.postDelayed(() -> {
                        acquireWifiLock();
                        saveMiniPcEntry(ssid, "hotspot", ssid, usePass, "http://10.42.0.1/remote.html");
                        openLanEntryInternal(ssid, "http://10.42.0.1/remote.html", "http://10.42.0.1:8080/remote.html", openLightsFull, false);
                    }, 3500);
                }
            } catch (Exception e) {
                Toast.makeText(this, "Conéctate manualmente a la Wi-Fi " + ssid, Toast.LENGTH_LONG).show();
            }
        }
    }

    private void openLanEntry(String name, String url, String fallbackUrl) {
        openLanEntry(name, url, fallbackUrl, false);
    }

    private void openLanEntry(String name, String url, String fallbackUrl, boolean openLightsFull) {
        openLanEntryInternal(name, url, fallbackUrl, openLightsFull, true);
    }

    private void openLanEntryInternal(String name, String url, String fallbackUrl, boolean openLightsFull, boolean persistLan) {
        String host = extractHostFromUrl(url);
        boolean isHotspot = "10.42.0.1".equals(host);
        if (!isHotspot && activeHotspotCallback != null) {
            releaseHotspotSpecifier();
        }
        if (isLocalHostUrl(url)) {
            ensureBoundToWifiNetwork();
        }

        String visualUrl = url;
        String visualFallback = fallbackUrl;
        if (url.contains(":5175")) {
            visualUrl = isHotspot
                    ? ("http://" + host + "/remote.html")
                    : ("http://" + host + ":8080/remote.html");
            visualFallback = "http://" + host + ":8080/remote.html";
        } else if (TextUtils.isEmpty(visualFallback)) {
            visualFallback = "http://" + host + ":8080/remote.html";
        }

        if (persistLan) {
            saveMiniPcEntry(name, "lan", "", "", visualUrl);
        }

        activeName = name;
        activeHost = host;
        activeVisualUrl = visualUrl;
        activeVisualFallbackUrl = visualFallback;

        if (openLightsFull) {
            openLightsFullForActiveHost();
        } else {
            openVisualsForActiveHost();
        }
    }

    private void applyWebViewMode(boolean lightsFull) {
        showingLightsFull = lightsFull;
        if (webView != null) {
            WebSettings ws = webView.getSettings();
            ws.setUseWideViewPort(lightsFull);
            ws.setLoadWithOverviewMode(lightsFull);
            ws.setSupportZoom(lightsFull);
            ws.setBuiltInZoomControls(lightsFull);
            ws.setDisplayZoomControls(false);
        }
        if (btnSwitchApp != null) {
            if (lightsFull) {
                btnSwitchApp.setText("📺 VISUALES");
                btnSwitchApp.setTextColor(Color.parseColor("#00E5FF"));
                btnSwitchApp.setBackground(boxBg(Color.parseColor("#083344"), Color.parseColor("#00E5FF"), 8));
            } else {
                btnSwitchApp.setText("💡 LUCES");
                btnSwitchApp.setTextColor(Color.parseColor("#FBBF24"));
                btnSwitchApp.setBackground(boxBg(Color.parseColor("#3B2606"), Color.parseColor("#F59E0B"), 8));
            }
        }
    }

    private void openLightsFullForActiveHost() {
        String host = TextUtils.isEmpty(activeHost) ? "10.42.0.1" : activeHost;
        String lightsUrl = "http://" + host + ":5175/";
        applyWebViewMode(true);
        openRemoteUrl("💡 LUCES · " + activeName, lightsUrl, lightsUrl);
    }

    private void openVisualsForActiveHost() {
        String host = TextUtils.isEmpty(activeHost) ? "10.42.0.1" : activeHost;
        String visUrl = TextUtils.isEmpty(activeVisualUrl)
                ? ("http://" + host + "/remote.html")
                : activeVisualUrl;
        String visFallback = TextUtils.isEmpty(activeVisualFallbackUrl)
                ? ("http://" + host + ":8080/remote.html")
                : activeVisualFallbackUrl;
        applyWebViewMode(false);
        String label = activeName + " · " + visUrl.replace("http://", "").replace("/remote.html", "");
        openRemoteUrl(label, visUrl, visFallback);
    }

    private void openRemoteUrl(String titleLabel, String url, String fallbackUrl) {
        if (isLocalHostUrl(url)) {
            ensureBoundToWifiNetwork();
        }
        acquireWifiLock();
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        activeBaseUrl = url;
        activeFallbackUrl = TextUtils.isEmpty(fallbackUrl) ? url : fallbackUrl;
        fallbackTried = false;
        webTitleText.setText(titleLabel);
        managerContainer.setVisibility(View.GONE);
        webContainer.setVisibility(View.VISIBLE);
        webView.loadUrl(url);
    }

    private void showManagerScreen() {
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        releaseWifiLock();
        webContainer.setVisibility(View.GONE);
        managerContainer.setVisibility(View.VISIBLE);
        renderLastUsedCard();
        renderSavedList();
    }

    // ==================== PERSISTENCIA (SHARED PREFERENCES) ====================

    private JSONArray loadSavedArray() {
        try {
            String raw = prefs.getString(KEY_SAVED_LIST, "[]");
            return new JSONArray(raw);
        } catch (Exception e) {
            return new JSONArray();
        }
    }

    private void saveSavedArray(JSONArray arr) {
        prefs.edit().putString(KEY_SAVED_LIST, arr.toString()).apply();
        renderSavedList();
        renderLastUsedCard();
    }

    private void saveMiniPcEntry(String name, String type, String ssid, String pass, String url) {
        try {
            JSONObject entry = new JSONObject();
            entry.put("name", name);
            entry.put("type", type);
            entry.put("ssid", ssid == null ? "" : ssid);
            entry.put("pass", TextUtils.isEmpty(pass) ? DEFAULT_HOTSPOT_PASS : pass);
            entry.put("url", url);

            prefs.edit().putString(KEY_LAST_ENTRY, entry.toString()).apply();

            JSONArray arr = loadSavedArray();
            JSONArray next = new JSONArray();
            next.put(entry);
            String keyNew = "hotspot".equals(type) ? ("H:" + ssid) : ("L:" + url);
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.optJSONObject(i);
                if (o == null) continue;
                String k = "hotspot".equals(o.optString("type"))
                        ? ("H:" + o.optString("ssid"))
                        : ("L:" + o.optString("url"));
                if (!keyNew.equals(k)) {
                    next.put(o);
                }
            }
            saveSavedArray(next);
        } catch (Exception ignored) {
        }
    }

    private String getSavedPassForSsid(String ssid) {
        JSONArray arr = loadSavedArray();
        for (int i = 0; i < arr.length(); i++) {
            JSONObject o = arr.optJSONObject(i);
            if (o != null && ssid.equals(o.optString("ssid")) && !TextUtils.isEmpty(o.optString("pass"))) {
                return o.optString("pass");
            }
        }
        return DEFAULT_HOTSPOT_PASS;
    }

    private void deleteSavedIndex(int idx) {
        JSONArray arr = loadSavedArray();
        JSONArray next = new JSONArray();
        for (int i = 0; i < arr.length(); i++) {
            if (i != idx) {
                JSONObject o = arr.optJSONObject(i);
                if (o != null) next.put(o);
            }
        }
        saveSavedArray(next);
    }

    // ==================== RENDER DE LISTAS Y DIÁLOGOS ====================

    private void addEmptyHint(LinearLayout parent, String text) {
        TextView tv = new TextView(this);
        tv.setText(text);
        tv.setTextColor(Color.parseColor("#64748B"));
        tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        tv.setBackground(boxBg(Color.parseColor("#0B111E"), Color.parseColor("#1E293B"), 8));
        tv.setPadding(dp(12), dp(10), dp(12), dp(10));
        parent.addView(tv);
    }

    private LinearLayout makeCardRow(String title, String subtitle, String actionText, View.OnClickListener onAction) {
        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.HORIZONTAL);
        card.setGravity(Gravity.CENTER_VERTICAL);
        card.setBackground(boxBg(Color.parseColor("#0F172A"), Color.parseColor("#1E293B"), 10));
        card.setPadding(dp(12), dp(10), dp(12), dp(10));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.bottomMargin = dp(8);
        card.setLayoutParams(lp);

        LinearLayout txtCol = new LinearLayout(this);
        txtCol.setOrientation(LinearLayout.VERTICAL);
        LinearLayout.LayoutParams txtLp = new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        txtLp.rightMargin = dp(6);
        txtCol.setLayoutParams(txtLp);

        TextView tvTitle = new TextView(this);
        tvTitle.setText(title);
        tvTitle.setTextColor(Color.WHITE);
        tvTitle.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        tvTitle.setTypeface(Typeface.DEFAULT_BOLD);
        tvTitle.setMaxLines(2);
        tvTitle.setEllipsize(TextUtils.TruncateAt.END);
        txtCol.addView(tvTitle);

        TextView tvSub = new TextView(this);
        tvSub.setText(subtitle);
        tvSub.setTextColor(Color.parseColor("#94A3B8"));
        tvSub.setTextSize(TypedValue.COMPLEX_UNIT_SP, 11);
        tvSub.setSingleLine(true);
        tvSub.setEllipsize(TextUtils.TruncateAt.END);
        txtCol.addView(tvSub);
        card.addView(txtCol);

        Button btn = makeBtn(actionText, Color.parseColor("#083344"), Color.parseColor("#00E5FF"), Color.parseColor("#00E5FF"));
        btn.setOnClickListener(onAction);
        card.addView(btn);
        return card;
    }

    private Button makeLightsQuickBtn(View.OnClickListener onClick) {
        Button btn = makeBtn("💡", Color.parseColor("#3B2606"), Color.parseColor("#FBBF24"), Color.parseColor("#F59E0B"));
        btn.setPadding(dp(10), dp(8), dp(10), dp(8));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.leftMargin = dp(6);
        btn.setLayoutParams(lp);
        btn.setOnClickListener(onClick);
        return btn;
    }

    private void renderLastUsedCard() {
        lastUsedCardWrap.removeAllViews();
        try {
            String raw = prefs.getString(KEY_LAST_ENTRY, "");
            if (TextUtils.isEmpty(raw)) return;
            JSONObject last = new JSONObject(raw);
            String name = last.optString("name", "Último Mini-PC");
            String type = last.optString("type", "lan");
            String ssid = last.optString("ssid", "");
            String pass = last.optString("pass", DEFAULT_HOTSPOT_PASS);
            String url = last.optString("url", "http://10.42.0.1/remote.html");

            lastUsedCardWrap.addView(makeSectionHeader("⚡ ÚLTIMO MINI-PC USADO"));
            String sub = "hotspot".equals(type) ? ("Wi-Fi " + ssid + " · 10.42.0.1") : url;
            LinearLayout card = makeCardRow("▶ " + name, sub, "ABRIR", v -> {
                if ("hotspot".equals(type) && !TextUtils.isEmpty(ssid)) {
                    connectToHotspot(ssid, pass, false);
                } else {
                    openLanEntry(name, url, url.replace("/remote.html", ":8080/remote.html"), false);
                }
            });
            card.addView(makeLightsQuickBtn(v -> {
                if ("hotspot".equals(type) && !TextUtils.isEmpty(ssid)) {
                    connectToHotspot(ssid, pass, true);
                } else {
                    openLanEntry(name, url, url.replace("/remote.html", ":8080/remote.html"), true);
                }
            }));
            card.setBackground(boxBg(Color.parseColor("#091B26"), Color.parseColor("#00E5FF"), 10));
            lastUsedCardWrap.addView(card);
        } catch (Exception ignored) {
        }
    }

    private void renderLanList() {
        lanListLayout.removeAllViews();
        List<DiscoveredHost> copy;
        synchronized (foundLanList) {
            copy = new ArrayList<>(foundLanList);
        }
        if (copy.isEmpty()) {
            addEmptyHint(lanListLayout, scanningLan
                    ? "⏳ Escaneando tu red actual..."
                    : "Ninguno detectado en la Wi-Fi/red actual. Conéctate abajo a un Hotspot o añade su IP.");
            return;
        }
        for (DiscoveredHost dh : copy) {
            LinearLayout card = makeCardRow(
                    (dh.isHotspot ? "🟢 " : "🖥 ") + dh.name,
                    dh.detail,
                    "ABRIR",
                    v -> openLanEntry(dh.name, dh.url, dh.fallbackUrl, false)
            );
            card.addView(makeLightsQuickBtn(v -> openLanEntry(dh.name, dh.url, dh.fallbackUrl, true)));
            lanListLayout.addView(card);
        }
    }

    private void renderWifiList() {
        wifiListLayout.removeAllViews();
        if (!hasLocationPermission()) {
            addEmptyHint(wifiListLayout, "Concede permiso de Ubicación (obligatorio en Android para ver redes Wi-Fi cercanas) y pulsa 🔄.");
            return;
        }
        List<WifiFound> list = new ArrayList<>(foundWifiMap.values());
        Collections.sort(list, Comparator.comparingInt((WifiFound a) -> a.level).reversed());

        List<WifiFound> filtered = new ArrayList<>();
        for (WifiFound wf : list) {
            boolean isAether = wf.ssid.toUpperCase(Locale.ROOT).contains("AETHER");
            if (isAether || showAllWifi) {
                filtered.add(wf);
            }
        }
        if (filtered.isEmpty()) {
            addEmptyHint(wifiListLayout, "No se ven redes Wi-Fi 'AETHER*' cerca. Activa la casilla de arriba si usaste otro nombre o pulsa 🔄.");
            return;
        }
        for (WifiFound wf : filtered) {
            String sigLabel = wf.level >= -60 ? "📶 Muy fuerte" : (wf.level >= -75 ? "📶 Buena" : "📶 Débil");
            LinearLayout card = makeCardRow(
                    "📡 " + wf.ssid,
                    sigLabel + " (" + wf.level + " dBm)",
                    "CONECTAR",
                    v -> connectToHotspot(wf.ssid, getSavedPassForSsid(wf.ssid), false)
            );
            card.addView(makeLightsQuickBtn(v -> connectToHotspot(wf.ssid, getSavedPassForSsid(wf.ssid), true)));
            Button keyBtn = makeBtn("🔑", Color.parseColor("#1E293B"), Color.WHITE, Color.parseColor("#334155"));
            LinearLayout.LayoutParams klp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
            klp.leftMargin = dp(6);
            keyBtn.setLayoutParams(klp);
            keyBtn.setOnClickListener(v -> showWifiPasswordDialog(wf.ssid));
            card.addView(keyBtn);
            wifiListLayout.addView(card);
        }
    }

    private void renderSavedList() {
        savedListLayout.removeAllViews();
        JSONArray arr = loadSavedArray();
        if (arr.length() == 0) {
            addEmptyHint(savedListLayout, "Aquí se guardarán automáticamente todos tus Mini-PCs al entrar por primera vez.");
            return;
        }
        for (int i = 0; i < arr.length(); i++) {
            final int idx = i;
            JSONObject o = arr.optJSONObject(i);
            if (o == null) continue;
            final String name = o.optString("name", "Mini-PC");
            final String type = o.optString("type", "lan");
            final String ssid = o.optString("ssid", "");
            final String pass = o.optString("pass", DEFAULT_HOTSPOT_PASS);
            final String url = o.optString("url", "http://10.42.0.1/remote.html");

            String sub = "hotspot".equals(type) ? ("Hotspot Wi-Fi: " + ssid + " · 10.42.0.1") : url;
            LinearLayout card = makeCardRow(
                    ("hotspot".equals(type) ? "📡 " : "🌐 ") + name,
                    sub,
                    "▶ ABRIR",
                    v -> {
                        if ("hotspot".equals(type) && !TextUtils.isEmpty(ssid)) {
                            connectToHotspot(ssid, pass, false);
                        } else {
                            openLanEntry(name, url, url, false);
                        }
                    }
            );
            card.addView(makeLightsQuickBtn(v -> {
                if ("hotspot".equals(type) && !TextUtils.isEmpty(ssid)) {
                    connectToHotspot(ssid, pass, true);
                } else {
                    openLanEntry(name, url, url, true);
                }
            }));
            Button delBtn = makeBtn("🗑", Color.parseColor("#3B0A0A"), Color.parseColor("#FCA5A5"), Color.parseColor("#7F1D1D"));
            LinearLayout.LayoutParams dlp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
            dlp.leftMargin = dp(6);
            delBtn.setLayoutParams(dlp);
            delBtn.setOnClickListener(v -> deleteSavedIndex(idx));
            card.addView(delBtn);
            savedListLayout.addView(card);
        }
    }

    private void showWifiPasswordDialog(String ssid) {
        EditText input = new EditText(this);
        input.setText(getSavedPassForSsid(ssid));
        input.setHint("Contraseña Wi-Fi");
        input.setPadding(dp(16), dp(12), dp(16), dp(12));
        new AlertDialog.Builder(this)
                .setTitle("Clave para " + ssid)
                .setView(input)
                .setPositiveButton("Conectar y Guardar", (d, w) -> {
                    String p = input.getText().toString().trim();
                    if (TextUtils.isEmpty(p)) p = DEFAULT_HOTSPOT_PASS;
                    saveMiniPcEntry(ssid, "hotspot", ssid, p, "http://10.42.0.1/remote.html");
                    connectToHotspot(ssid, p);
                })
                .setNegativeButton("Cancelar", null)
                .show();
    }

    private void showAddManualDialog() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(18), dp(12), dp(18), dp(4));

        EditText inpName = new EditText(this);
        inpName.setHint("Nombre (ej: Escenario Izquierda)");
        box.addView(inpName);

        EditText inpHost = new EditText(this);
        inpHost.setHint("IP (ej: 192.168.1.151) o Nombre Wi-Fi (ej: AETHER-2)");
        inpHost.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_URI);
        box.addView(inpHost);

        EditText inpPass = new EditText(this);
        inpPass.setHint("Clave Hotspot si es Wi-Fi (defecto: " + DEFAULT_HOTSPOT_PASS + ")");
        box.addView(inpPass);

        new AlertDialog.Builder(this)
                .setTitle("Añadir Mini-PC")
                .setView(box)
                .setPositiveButton("Guardar y Abrir", (d, w) -> {
                    String val = inpHost.getText().toString().trim();
                    if (TextUtils.isEmpty(val)) return;
                    String name = inpName.getText().toString().trim();
                    if (TextUtils.isEmpty(name)) name = val;
                    boolean looksLikeIpOrUrl = val.startsWith("http") || val.matches("^[0-9]{1,3}(\\.[0-9]{1,3}){3}(:[0-9]+)?$") || val.endsWith(".local");
                    if (looksLikeIpOrUrl) {
                        boolean wantsLights = val.contains(":5175");
                        String u;
                        if (val.startsWith("http")) {
                            u = val;
                        } else if (wantsLights) {
                            u = "http://" + val + (val.endsWith("/") ? "" : "/");
                        } else {
                            u = "http://" + (val.contains(":") ? val : (val + ":8080")) + "/remote.html";
                        }
                        if (!wantsLights && !u.endsWith(".html") && !u.endsWith("/")) {
                            u += "/remote.html";
                        }
                        openLanEntry(name, u, u, wantsLights);
                    } else {
                        String pass = inpPass.getText().toString().trim();
                        if (TextUtils.isEmpty(pass)) pass = DEFAULT_HOTSPOT_PASS;
                        saveMiniPcEntry(name, "hotspot", val, pass, "http://10.42.0.1/remote.html");
                        connectToHotspot(val, pass);
                    }
                })
                .setNegativeButton("Cancelar", null)
                .show();
    }

    // ==================== AUTO-ACTUALIZACIÓN IN-APP DE LA APK ====================

    @SuppressWarnings("deprecation")
    private int getInstalledVersionCode() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            if (Build.VERSION.SDK_INT >= 28) {
                return (int) pi.getLongVersionCode();
            }
            return pi.versionCode;
        } catch (Exception e) {
            return 4;
        }
    }

    private String getInstalledVersionName() {
        try {
            PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            if (!TextUtils.isEmpty(pi.versionName)) return pi.versionName;
        } catch (Exception ignored) {
        }
        return "1.3";
    }

    private String resolveMiniPcApkUrl() {
        if (!TextUtils.isEmpty(availableApkUrl) && availableApkUseWifi) {
            return availableApkUrl;
        }
        synchronized (foundLanList) {
            for (DiscoveredHost dh : foundLanList) {
                String h = extractHostFromUrl(dh.url);
                if (!TextUtils.isEmpty(h)) {
                    return "10.42.0.1".equals(h)
                            ? "http://10.42.0.1/AETHER-VJ-Manager.apk"
                            : ("http://" + h + ":8080/AETHER-VJ-Manager.apk");
                }
            }
        }
        return "http://10.42.0.1/AETHER-VJ-Manager.apk";
    }

    private void showApkUpdateDialog() {
        final int curCode = getInstalledVersionCode();
        final String curName = getInstalledVersionName();

        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(18), dp(12), dp(18), dp(6));

        final TextView infoTv = new TextView(this);
        infoTv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        if (availableApkVersionCode > curCode) {
            infoTv.setText("Instalada: v" + curName + " (código " + curCode + ")\n"
                    + "Disponible: v" + availableApkVersionName + " en " + availableApkSource
                    + "\n\nComprobando también Mini-PC y GitHub...");
        } else {
            infoTv.setText("Instalada: v" + curName + " (código " + curCode + ")\n\n⏳ Buscando actualizaciones en Mini-PC (sin Internet) y GitHub...");
        }
        box.addView(infoTv);

        final Button btnInstallFound = makeBtn(
                availableApkVersionCode > curCode
                        ? ("⬆️ Instalar v" + availableApkVersionName + " (" + availableApkSource + ")")
                        : "⬆️ Instalar actualización",
                Color.parseColor("#14532D"), Color.parseColor("#BBF7D0"), Color.parseColor("#22C55E"));
        LinearLayout.LayoutParams lpFound = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lpFound.topMargin = dp(12);
        btnInstallFound.setLayoutParams(lpFound);
        btnInstallFound.setVisibility(availableApkVersionCode > curCode ? View.VISIBLE : View.GONE);
        box.addView(btnInstallFound);

        AlertDialog dialog = new AlertDialog.Builder(this)
                .setTitle("Actualizar AETHER-VJ")
                .setView(box)
                .setPositiveButton("📡 Desde Mini-PC", (d, w) -> startApkDownloadAndInstall(resolveMiniPcApkUrl(), true))
                .setNeutralButton("🌐 Desde GitHub", (d, w) -> startApkDownloadAndInstall(GITHUB_APK_URL, false))
                .setNegativeButton("Cerrar", null)
                .create();

        btnInstallFound.setOnClickListener(v -> {
            dialog.dismiss();
            if (!TextUtils.isEmpty(availableApkUrl)) {
                startApkDownloadAndInstall(availableApkUrl, availableApkUseWifi);
            }
        });

        dialog.show();
        checkUpdatesFromAllSources(curCode, infoTv, btnInstallFound);
    }

    private void checkUpdatesFromAllSources(final int curCode, final TextView infoTv, final Button btnInstallFound) {
        new Thread(() -> {
            final List<String> checks = new ArrayList<>();
            Network wifiNet = findBestWifiNetwork();
            List<String> hostPrefixes = new ArrayList<>();
            hostPrefixes.add("http://10.42.0.1");
            hostPrefixes.add("http://10.42.0.1:8080");
            synchronized (foundLanList) {
                for (DiscoveredHost dh : foundLanList) {
                    String h = extractHostFromUrl(dh.url);
                    String p1 = "http://" + h + ":8080";
                    String p2 = "http://" + h;
                    if (!hostPrefixes.contains(p1)) hostPrefixes.add(p1);
                    if (!hostPrefixes.contains(p2)) hostPrefixes.add(p2);
                }
            }

            // 1) Comprobar Mini-PC por Wi-Fi/LAN (funciona sin Internet)
            boolean miniPcChecked = false;
            for (String prefix : hostPrefixes) {
                HttpURLConnection conn = null;
                try {
                    conn = openHttpConnection(prefix + "/api/apk-info", wifiNet, 900, 1200);
                    if (conn.getResponseCode() == 200) {
                        JSONObject obj = new JSONObject(readHttpText(conn));
                        if (obj.optBoolean("ok", false) && obj.optBoolean("apkAvailable", false)) {
                            miniPcChecked = true;
                            int vCode = obj.optInt("versionCode", 0);
                            String vName = obj.optString("versionName", "?");
                            String apkPath = obj.optString("apkUrl", "/AETHER-VJ-Manager.apk");
                            String hostLabel = extractHostFromUrl(prefix);
                            checks.add("• Mini-PC (" + hostLabel + "): v" + vName + " (código " + vCode + ")");
                            recordAvailableApkUpdate(vCode, vName, prefix + apkPath, "Mini-PC (" + hostLabel + ")", true);
                            break;
                        }
                    }
                } catch (Exception ignored) {
                } finally {
                    if (conn != null) conn.disconnect();
                }
            }
            if (!miniPcChecked) {
                checks.add("• Mini-PC: no responde en red actual");
            }

            // 2) Comprobar GitHub (usando red con Internet validado si existe)
            Network netInternet = findInternetNetwork();
            HttpURLConnection ghConn = null;
            try {
                ghConn = openHttpConnection(GITHUB_MANIFEST_URL, netInternet, 3500, 4000);
                if (ghConn.getResponseCode() == 200) {
                    String xml = readHttpText(ghConn);
                    Matcher mc = Pattern.compile("android:versionCode=\"(\\d+)\"").matcher(xml);
                    Matcher mn = Pattern.compile("android:versionName=\"([^\"]+)\"").matcher(xml);
                    if (mc.find()) {
                        int ghCode = Integer.parseInt(mc.group(1));
                        String ghName = mn.find() ? mn.group(1) : ("v" + ghCode);
                        checks.add("• GitHub: v" + ghName + " (código " + ghCode + ")");
                        recordAvailableApkUpdate(ghCode, ghName, GITHUB_APK_URL, "GitHub", false);
                    } else {
                        checks.add("• GitHub: respuesta sin versión");
                    }
                } else {
                    checks.add("• GitHub: HTTP " + ghConn.getResponseCode());
                }
            } catch (Exception e) {
                checks.add("• GitHub: sin conexión a Internet");
            } finally {
                if (ghConn != null) ghConn.disconnect();
            }

            mainHandler.post(() -> {
                StringBuilder sb = new StringBuilder();
                sb.append("Instalada: v").append(getInstalledVersionName())
                        .append(" (código ").append(curCode).append(")\n\n");
                for (String c : checks) {
                    sb.append(c).append('\n');
                }
                if (availableApkVersionCode > curCode) {
                    sb.append("\n✅ Hay nueva versión v").append(availableApkVersionName)
                            .append(" en ").append(availableApkSource).append('.');
                    btnInstallFound.setText("⬆️ Instalar v" + availableApkVersionName + " (" + availableApkSource + ")");
                    btnInstallFound.setVisibility(View.VISIBLE);
                } else {
                    sb.append("\n✅ Ya tienes la última versión instalada.");
                    btnInstallFound.setVisibility(View.GONE);
                }
                infoTv.setText(sb.toString().trim());
            });
        }).start();
    }

    private void startApkDownloadAndInstall(final String apkUrl, final boolean useWifiNetwork) {
        if (downloadingApk) {
            Toast.makeText(this, "Ya hay una descarga en curso...", Toast.LENGTH_SHORT).show();
            return;
        }
        if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
            pendingInstallApkUrl = apkUrl;
            pendingInstallUseWifi = useWifiNetwork;
            new AlertDialog.Builder(this)
                    .setTitle("Permiso para instalar")
                    .setMessage("Activa 'Permitir desde esta fuente' para AETHER-VJ y pulsa atrás. La actualización seguirá automáticamente.")
                    .setPositiveButton("Abrir permiso", (d, w) -> {
                        try {
                            Intent i = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                                    Uri.parse("package:" + getPackageName()));
                            startActivity(i);
                        } catch (Exception e) {
                            Toast.makeText(MainActivity.this, "Activa orígenes desconocidos en Ajustes", Toast.LENGTH_LONG).show();
                        }
                    })
                    .setNegativeButton("Cancelar", (d, w) -> pendingInstallApkUrl = null)
                    .show();
            return;
        }

        downloadingApk = true;
        statusBanner.setText("⬇️ Descargando actualización de AETHER-VJ...");
        Toast.makeText(this, "⬇️ Descargando APK...", Toast.LENGTH_SHORT).show();

        new Thread(() -> {
            HttpURLConnection conn = null;
            PackageInstaller.Session session = null;
            try {
                Network net = useWifiNetwork ? findBestWifiNetwork() : findInternetNetwork();
                String tryUrl = apkUrl;
                conn = openHttpConnection(tryUrl, net, 15000, 30000);
                int code = conn.getResponseCode();
                if (code != 200 && useWifiNetwork && tryUrl.startsWith("http://10.42.0.1/")) {
                    conn.disconnect();
                    tryUrl = "http://10.42.0.1:8080/AETHER-VJ-Manager.apk";
                    conn = openHttpConnection(tryUrl, net, 15000, 30000);
                    code = conn.getResponseCode();
                }
                if (code != 200) {
                    throw new IllegalStateException("HTTP " + code + " al descargar " + tryUrl);
                }

                long total = conn.getContentLengthLong();
                PackageInstaller pi = getPackageManager().getPackageInstaller();
                PackageInstaller.SessionParams params =
                        new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                params.setAppPackageName(getPackageName());
                if (total > 0) params.setSize(total);

                int sessionId = pi.createSession(params);
                session = pi.openSession(sessionId);

                try (InputStream in = conn.getInputStream();
                     OutputStream out = session.openWrite("aether-vj-update.apk", 0, total > 0 ? total : -1)) {
                    byte[] buf = new byte[16384];
                    long readSum = 0;
                    int lastPct = -1;
                    int n;
                    while ((n = in.read(buf)) != -1) {
                        out.write(buf, 0, n);
                        readSum += n;
                        if (total > 0) {
                            int pct = (int) ((readSum * 100L) / total);
                            if (pct != lastPct && (pct % 10 == 0 || pct == 100)) {
                                lastPct = pct;
                                final int showPct = pct;
                                mainHandler.post(() -> statusBanner.setText("⬇️ Descargando APK... " + showPct + "%"));
                            }
                        }
                    }
                    session.fsync(out);
                }

                Intent callbackIntent = new Intent(MainActivity.this, MainActivity.class);
                callbackIntent.setAction(ACTION_INSTALL_APK_RESULT);
                int piFlags = Build.VERSION.SDK_INT >= 31
                        ? (PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_MUTABLE)
                        : PendingIntent.FLAG_UPDATE_CURRENT;
                PendingIntent pendingIntent = PendingIntent.getActivity(
                        MainActivity.this, sessionId, callbackIntent, piFlags);

                mainHandler.post(() -> statusBanner.setText("📦 Abriendo instalador de Android..."));
                session.commit(pendingIntent.getIntentSender());
                session.close();
                session = null;
            } catch (Exception e) {
                if (session != null) {
                    try {
                        session.abandon();
                    } catch (Exception ignored) {
                    }
                }
                final String errMsg = e.getMessage() != null ? e.getMessage() : e.getClass().getSimpleName();
                mainHandler.post(() -> {
                    statusBanner.setText("❌ Error actualizando APK: " + errMsg);
                    Toast.makeText(MainActivity.this, "Error descargando APK: " + errMsg, Toast.LENGTH_LONG).show();
                });
            } finally {
                if (conn != null) conn.disconnect();
                downloadingApk = false;
            }
        }).start();
    }
}
