---
id: technology/software/mobile/android-security-and-runtime-code
pillar: technology
subdomain: software
tags: [android, security, dynamic-code, chaquopy, sandbox]
file_types: ["*.kt", "*.java", "AndroidManifest.xml", "*.whl"]
---

# Domain Playbook: Android Security & Runtime Code Loading

*Covers: Dynamic runtime code loading (DEX, Chaquopy Python wheels, script engines, dynamic feature modules), JNI/hybrid bridges, HTTPS pinning, WebView/Intent/ContentProvider hardening, and mobile sandbox boundary enforcement.*

## Map

* **Dynamic Execution Surface**: App runtime fetches, extracts, or loads executable assets (Python `.whl`/`.py`, DEX bytecode, native `.so` libraries, or JavaScript scripts) at runtime.
* **Bridge Boundary & Marshaling**: Data conversion and callback lifecycles between Java/Kotlin and guest runtimes (Python/JS/JNI), preventing global ref leaks and R8 symbol stripping.
* **Integrity & Origin Verification**: Remote code providers (PyPI, CDN, remote servers) require cryptographic SHA-256 hash validation and HTTPS TLS certificate pinning before extraction.
* **Sandbox & IPC Boundaries**: Unverified code execution occurs within app process memory space (`filesDir`, `codeCacheDir`); IPC (`Intent`, `ContentProvider`, `WebView`, `FileProvider`, embedded local servers) must enforce explicit origin, path, and permission boundaries.
* **Update & Fallback Lifecycles**: Failure or corruption during dynamic engine updates must trigger atomic fallback to pre-compiled bundled binaries without leaving corrupted active version flags.

## Simulate

1. **Malicious Package Injection**: Intercept dynamic code update HTTP responses (e.g., PyPI JSON release metadata) with a modified ZIP/wheel payload missing matching SHA-256 hashes. Confirm runtime rejects payload before extraction.
2. **Atomic Engine Fallback**: Corrupt or truncate a dynamically downloaded code archive mid-extraction (or simulate `am kill` / coroutine cancellation). Verify engine detects mismatch and atomically falls back to bundled asset without partial `.tmp` state.
3. **Sandbox & IPC Boundary Probe**: Verify dynamic script engines cannot access KeyStore credentials, un-scrubbed tokens, or unexported `ContentProvider` / `WebView` `@JavascriptInterface` bridges.
4. **Path Traversal Extraction Probe**: Attempt archive or `ContentProvider.openFile` extraction containing relative paths (`../`). Verify canonical path validation (`Zip Slip`) rejects extraction outside target directory.

## Typical Failures

| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **Unverified Package Extraction** | Fetching PyPI wheels or script archives without SHA-256 matching. | Arbitrary code execution in app sandbox if mirror or transit is compromised. |
| **Non-Atomic Engine Switch** | Writing active version marker before ZIP extraction finishes. | App startup crashes in crash loop if update fails mid-download. |
| **Cleartext HTTP / Trust-All TLS** | `usesCleartextTraffic="true"`, custom `X509TrustManager`, or `handler.proceed()` in `WebView`. | Man-in-the-Middle (MitM) code injection and silent executable substitution. |
| **Unrestricted Script / Bridge Scoping** | Exposing raw Android `Context`, `@JavascriptInterface`, or JNI refs without origin/lifecycle bounds. | Script exfiltrates private DBs or leaks `JNI local/global reference table overflow`. |
| **Missing Zip Slip / Provider Path Check** | Extracting ZIPs or serving `ContentProvider.openFile` using raw entry/`lastPathSegment` names. | Directory traversal overwrites or reads internal application files. |

## Edge Cases

* **PyPI Metadata & ABI Mismatches**: PyPI wheel releases occasionally include multiple architecture targets or pre-release tags; parsing must strictly match expected target ABI (`arm64-v8a`) and verify digests.
* **Native Library Loading Interop**: Loading dynamic `.so` libraries on Android 10+ (API 29+) requires files to reside in executable app-private storage (`context.applicationInfo.nativeLibraryDir` or `codeCacheDir`).
* **Coroutine Cancellation Mid-Extraction**: Aborting update downloads during file stream copy leaves partial `.tmp` files; cleanup handlers must delete incomplete archives inside `withContext(NonCancellable)` before rethrowing `CancellationException`.
* **ProGuard/R8 Stripping of Bridge Signatures**: Aggressive minification strips methods called across JNI or Python/JS bridges unless explicitly preserved with `-keep` rules.
* **TLS Certificate Pinning & Corporate Proxies**: Updating dynamic scripts behind middleboxes can fail TLS handshakes unless explicit fallback notifications alert users (never bypass via `handler.proceed()`).

## Personas

* **Hostile Network Injector**: Attempts MitM attacks on dynamic script engine updates or WebView/TLS handshakes to execute arbitrary payloads in app context.
* **Novice Developer**: Implements dynamic engine updater without hash checking, atomic file writes, or JNI/ProGuard `-keep` rules, creating crash loops on poor networks or release builds.
* **Privacy & IPC Auditor**: Probes `AndroidManifest.xml`, `ContentProvider`, `WebView`, `Intent.parseUri`, and embedded HTTP servers for sandbox and credential leaks.
* **Play Store Policy Reviewer**: Flags `QUERY_ALL_PACKAGES`, `USE_EXACT_ALARM`, `MANAGE_EXTERNAL_STORAGE`, and `usesCleartextTraffic="true"` violations.

## Line-Level & Implementation Checks

- **Zip Slip & `ContentProvider` canonical path boundary**: Verify archive extraction and `ContentProvider.openFile` check `entryFile.canonicalPath.startsWith(targetDir.canonicalPath + File.separator)` (including the trailing separator!) before creating parent dirs or opening `ParcelFileDescriptor`.
- **SHA-256 verification before extraction & atomic flag**: Confirm downloaded wheel/DEX archives verify `MessageDigest.getInstance("SHA-256")` against expected digest *before* unzipping, and `active_version` marker is written last via temp file + `File.renameTo()`.
- **Stream cleanup, JNI refs & ProGuard `-keep`**: Check `ZipInputStream`, `InputStream`, and `HttpURLConnection` use `.use { }`, `CancellationException` cleans up `.tmp` in `NonCancellable`, JNI global refs are freed, and `proguard-rules.pro` has `-keep` rules for JNI/bridge classes.
- **TLS, WebView & Manifest hardening**: Verify `network_security_config.xml` sets `cleartextTrafficPermitted="false"`, `WebView` sets `setAllowFileAccess(false)` / `setAllowUniversalAccessFromFileURLs(false)` and never calls `handler.proceed()`, `ContentProvider` sets `exported="false"`, and embedded servers bind `127.0.0.1` with auth.
- **Trust-All `X509TrustManager` & `onReceivedSslError`**: Never use empty `checkServerTrusted`, `HostnameVerifier` returning `true`, or `handler?.proceed()`; use system defaults, custom CAs in `network_security_config.xml`, and `handler?.cancel()`.
- **Exported `ContentProvider` without permission**: Set `android:exported="false"` and `android:grantUriPermissions="true"` on sensitive `ContentProvider`s so `openFile()` is not exposed to any app.
- **Encrypted backup Keystore tag crash**: Exclude Keystore-encrypted files (`EncryptedSharedPreferences`/`SQLCipher`) in `fullBackupContent` or set `allowBackup="false"` so new devices do not restore unreadable ciphertext.

## Verification Commands

- `./gradlew testDebugUnitTest` — runs Zip Slip, SHA-256 mismatch, and atomic-fallback unit tests.
- `./gradlew lintDebug` — checks `AndroidManifest.xml` security flags, cleartext traffic, and resource leaks.
- `rg -n "-keep class" app/proguard-rules.pro 2>/dev/null || true` — verifies ProGuard keep rules cover JNI/guest runtime bridge entry points.
- `rg -n "chaquopy|packaging" app/build.gradle.kts 2>/dev/null || true` — scans Gradle configuration for embedded runtime packaging flags.
- `python3 -m py_compile assets/**/*.py` / `ruff check .` — validates bundled/dynamic Python script syntax.

## Learned Edge Cases

*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
* **[API 34+ Internal Implicit Intent & `PendingIntent` Crash]**: Sending an implicit `Intent` to an unexported component or creating a `PendingIntent.FLAG_MUTABLE` with an implicit `Intent` on `targetSdk >= 34` throws `IllegalArgumentException`/`SecurityException` -> Make internal intents explicit (`setPackage`/`setComponent`) and default `PendingIntent` to `FLAG_IMMUTABLE`.
* **[WebView `shouldOverrideUrlLoading` & `Intent.parseUri` Hijack]**: Forwarding intercepted WebView URLs or `Intent.parseUri(url, URI_INTENT_SCHEME)` directly to `startActivity()` lets pages launch `intent://` or internal components -> Enforce an `http`/`https` domain allowlist, clear `component`/`selector`, strip URI grant flags, and add `CATEGORY_BROWSABLE`.
* **[Unauthenticated `@JavascriptInterface` Without Origin Check]**: Exposing `@JavascriptInterface` methods to any URL loaded in a `WebView` lets untrusted pages trigger privileged actions -> Restrict bridge methods to an explicit HTTPS origin allowlist and require user confirmation.
* **[Biometric Keystore `InvalidKeyException` OEM Quirk]**: Catching only `KeyPermanentlyInvalidatedException` when initializing a biometric `Cipher` crashes on OEM devices that throw a plain `InvalidKeyException` -> Catch `InvalidKeyException` as well and prompt re-authentication/re-enrollment.
* **[`FLAG_SECURE` Missing on `Dialog` Windows]**: Setting `FLAG_SECURE` on an `Activity` does not protect `Dialog` windows, which use separate `Window` instances -> Apply `FLAG_SECURE` explicitly on every sensitive `Dialog.getWindow()`.
* **[`FileProvider` ClipData URI Read Denial]**: Setting `FLAG_GRANT_READ_URI_PERMISSION` only on the root `ACTION_SEND` intent can fail to propagate to chooser targets -> Set `intent.clipData = ClipData.newRawUri("", uri)` alongside `FLAG_GRANT_READ_URI_PERMISSION`.
* **[Play Store Restricted Permissions (`USE_EXACT_ALARM` / `MANAGE_EXTERNAL_STORAGE`)]**: Declaring `USE_EXACT_ALARM` (non-clock/calendar) or `MANAGE_EXTERNAL_STORAGE` (general file/photo access) triggers automated Play Store rejection -> Use `SCHEDULE_EXACT_ALARM`/`WorkManager` and Android Photo Picker (`PickVisualMedia`) or SAF.
* **[Unauthenticated Embedded Server Binding `0.0.0.0`]**: Starting an embedded HTTP/WebSocket server (Ktor/NanoHTTPD) without specifying `127.0.0.1` or auth exposes control endpoints to the LAN -> Bind `127.0.0.1` for local-only use or enforce token authentication on all routes.
* **[JNI Global Reference Table Overflow]**: Retaining JNI global refs across native-to-managed callback loops without freeing them causes `JNI local/global reference table overflow` OOM crashes -> Release global refs deterministically in `finally`/cleanup hooks.
* **[Default `taskAffinity` Enabling StrandHogg Task Hijacking]**: Leaving default `taskAffinity` on exported `Activity` components lets malicious apps overlay phishing screens onto the app's task stack -> Set `android:taskAffinity=""` in `<application>` or on sensitive `Activity` declarations.
* **[`FileProvider` `<root-path>` Filesystem Exposure]**: Configuring `<root-path name="..." path="." />` in `file_paths.xml` exposes the entire device/app filesystem (including `shared_prefs` and databases) if a URI path is attacker-controlled -> Use narrow subdirectories like `<files-path name="exports" path="exports/" />` or `<cache-path>` and validate filenames before building URIs.
* **[`SharedPreferences` `MODE_WORLD_READABLE` / `MODE_WORLD_WRITEABLE`]**: Passing `MODE_WORLD_READABLE` or `MODE_WORLD_WRITEABLE` to `getSharedPreferences()` throws `SecurityException` on `targetSdk >= 24` and exposes app data on older APIs -> Always use `Context.MODE_PRIVATE` (and `EncryptedSharedPreferences` for sensitive tokens) and share data via `FileProvider` or `ContentProvider`.
* **[HealthConnect Missing Rationale Intent Filter]**: Requesting `HealthConnectClient` permissions without declaring `androidx.health.ACTION_SHOW_PERMISSIONS_RATIONALE` in `AndroidManifest.xml` (and `android.intent.action.VIEW_PERMISSION_USAGE` for Android 14+) causes `PermissionController` to silently reject or crash permission prompts -> Declare both rationale intent filters and check `HealthConnectClient.getSdkStatus()` before launching the permission contract.
