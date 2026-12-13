---
id: technology/software/mobile/native-and-cross-platform
pillar: technology
subdomain: software
tags: [ios, android, react-native, flutter, permissions]
file_types: ["*.kt", "*.java", "*.swift", "*.m", "*.mm", "*.dart", "AndroidManifest.xml", "Info.plist"]
---

# Domain Playbook: Native & Cross-Platform

*Covers: iOS/Android app architecture, React Native/Flutter bridge behavior, runtime permissions, deep linking, OS kill recovery, and app store compliance.*

## Map

- **Platform boundary**: Shared JS/Dart domain logic vs native modules (camera, biometrics, BLE, Keychain/Keystore, background tasks).
- **Permission & privacy flow**: Pre-prompt rationale -> OS runtime request -> granted / denied / "Ask Every Time" / Settings deep-link recovery.
- **Navigation & deep linking**: Universal Links (iOS AASA) / App Links (Android `assetlinks.json`) -> cold-start auth gate -> target screen + Back stack.
- **Process death & state restoration**: Android OS killing backgrounded activity under memory pressure while keeping navigation stack.
- **Release & compatibility matrix**: Min OS versions, 64-bit ABI, store review rules (IAP, account deletion, privacy manifests), and OTA update safety.

## Simulate

- **Permission denial & revocation trace**: Deny camera/location permanently, then revoke another permission in OS Settings while app is backgrounded (on Android, revoking triggers process restart); verify clean fallback UI with "Open Settings" button instead of crash or infinite spinner.
- **Android process-death simulation**: Enable "Don't keep activities" / kill app process via `adb shell am kill` while mid-form on screen #3; resume app and verify view state restores or restarts gracefully without `NullPointerException` on uninitialized singletons.
- **Cold-start deep-link trace**: Tap a universal link (`app.example.com/orders/42`) while logged out and app fully terminated; verify app preserves intended route across login/biometric unlock and lands on `/orders/42` with working Back button.
- **Force-upgrade & N-3 API check**: Simulate an un-updated `v1.0` binary from 9 months ago hitting current backend; verify graceful schema compatibility or non-blocking/hard upgrade gate controlled by remote config.
- **Low-end 2 GB RAM device check**: Scroll image-heavy feeds on a budget Android device (`<= 2 GB` RAM); verify image downsampling (`max_decode_px`), flat view hierarchy, and zero main-thread bridge congestion.

## Typical Failures

| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Assuming in-memory singletons survive backgrounding | OS reclaims RAM while user checks SMS/2FA | App crashes with null user/session on resume |
| Requesting all OS permissions on first launch | User sees 4 system popups before seeing value | High denial rate; iOS blocks re-prompting permanently |
| Storing tokens in `AsyncStorage`/`SharedPreferences` | Rooted device or backup extraction | Plaintext credentials leaked; fails mobile security audit |
| Unbounded bridge calls in scroll/animation loop | React Native JS->Native JSON marshaling at 60Hz | Dropped frames (`< 20 fps`), sluggish gestures, ANR/watchdog kills |
| Missing in-app account deletion & IAP compliance | App Store / Play Store submission | Guaranteed store rejection (`Guideline 5.1.1(v)` / `3.1.1`) |
| Shipping breaking native change via JS OTA update | CodePush/EAS Update targets old native binary | Immediate startup crash for users who haven't updated via store |
| Hardcoded safe-area / fixed-pixel layouts | Notches, Dynamic Island, foldables, font scaling | Clipped buttons, overlapping status bars, unreadable text |

## Edge Cases

- **Biometric enrollment change & `ON_STOP` race**: User adds a new fingerprint/FaceID (`KeyPermanentlyInvalidatedException`) or system biometric/file-picker dialogs fire `ON_STOP`/`ON_PAUSE`, desynchronizing auth flags -> fall back to password login and guard auto-lock with `isChangingConfigurations`.
- **iOS Universal Link & Android App Links redirects**: Redirecting a deep link through a tracker domain or serving `/.well-known/assetlinks.json` via 301/302 (or without `application/json`) breaks OS verification and opens the browser.
- **Android 13+/14+/15+ platform changes**: Missing `POST_NOTIFICATIONS`, declared `foregroundServiceType`, `ACCESS_BACKGROUND_LOCATION` requested alongside foreground location, or Android 15 edge-to-edge `WindowInsets` / 16KB ELF page alignment (`NDK 27+`) causes crashes or obscured UI.
- **Dynamic font scaling & TalkBack list focus**: Fixed-height buttons truncate at `200%` text; `notifyDataSetChanged()` in `RecyclerView` or missing `key` in Compose `LazyColumn` snaps TalkBack focus to the top (use `DiffUtil` or stable keys).
- **Keychain persistence across iOS reinstall**: iOS Keychain survives app uninstall; fresh install may read stale auth tokens from prior install unless cleared on first-run flag.
- **Async API 33+ Callback Timeouts**: Wrapping callback-based framework APIs (`Geocoder.GeocodeListener`) in `suspendCancellableCoroutine` with `withTimeoutOrNull` leaks continuation references unless unregistered in `invokeOnCancellation`.

## Personas

- **Permission-Denying Privacy User**: Taps "Don't Allow" on every popup and revokes location in OS Settings mid-session.
- **2 GB Budget Android Under Memory Pressure**: Switches out to WhatsApp for 2FA code while Android kills the app process in the background.
- **Cold-Start Deep-Linker**: Opens an email link while logged out and app force-closed.
- **App Store Reviewer**: Tests account deletion flow, external payment links, and IPv6-only network compatibility.

## Line-Level & Implementation Checks

- **Coroutine, Flow & Compose lifecycle hygiene**: Verify `suspendCancellableCoroutine` unregisters listeners in `invokeOnCancellation`, `catch (e: CancellationException)` rethrows `e`, Flows collect via `repeatOnLifecycle(STARTED)`, and Compose `LaunchedEffect` uses `rememberUpdatedState` for volatile callbacks.
- **Secure storage, clipboard & locale hygiene**: Check auth tokens use `EncryptedSharedPreferences`/Keychain (never `AsyncStorage`/`SharedPreferences`), sensitive clipboards set `ClipDescription.EXTRA_IS_SENSITIVE`, and machine-to-machine `String.format()` calls pass `Locale.US`.
- **OkHttp `Authenticator` & archive/stream bounds**: Verify `Authenticator` checks `response.priorResponse?.code == 401` (or refresh URL) to prevent infinite 401 loops; `ContentResolver.openInputStream` streams in bounded chunks via `.use {}` and `openOutputStream(uri, "wt")` truncates SAF overwrites.
- **Hardware & UI resource cleanup**: Confirm `WebView.destroy()` runs in `onDestroy()`, `ExoPlayer.release()` runs in `onStop()`/`onPause()`, `BluetoothGatt.close()` runs on `STATE_DISCONNECTED`, and `ProcessCameraProvider.unbindAll()` precedes `bindToLifecycle()`.

## Verification Commands

- `./gradlew testDebugUnitTest lintDebug` — runs Android unit tests, coroutine/lifecycle lint, and manifest checks.
- `xcodebuild test -scheme App -destination 'platform=iOS Simulator,name=iPhone 15'` (or `flutter test` / `npm test`) — runs iOS/cross-platform unit tests.

## Learned Edge Cases

*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **ContentResolver URI stream memory multiplication**: Reading large shared file URIs via `ContentResolver.openInputStream` into intermediate byte buffers before UTF-8 decoding doubles heap allocation and triggers OOM on low-RAM budget devices.
- **MediaStore pending flag & write transactionality**: Writing media to Android `MediaStore` without setting `IS_PENDING = 1` during stream copy and deleting orphan URIs on error leaks corrupted 0-byte files into the user gallery.
- **DocumentProvider overwrite truncation (`"wt"`)**: Calling `ContentResolver.openOutputStream(uri)` without `"wt"` mode when overwriting an existing SAF document leaves trailing bytes from the prior file; pass `"wt"` and enforce size bounds.
- **16KB page size native ELF alignment crash**: Bundling `.so` libraries built with older NDKs on Android 15 16KB page-size devices causes fatal `UnsatisfiedLinkError` on launch; recompile with NDK 27+ or `-Wl,-z,max-page-size=16384`.
- **Android 15 mandatory edge-to-edge obscuration**: Targeting `targetSdk = 35` forces edge-to-edge rendering system-wide, drawing bottom bars or inputs behind system gesture bars/IME unless `WindowInsetsCompat` or `Modifier.windowInsetsPadding()` is applied.
- **Hilt `@ApplicationContext` window token crash**: Injecting `@ApplicationContext` into UI-showing singletons throws `WindowManager$BadTokenException`; inject `@ActivityContext` in Activity-scoped classes or emit UI events via Flows.
- **In-App Updates stuck in `DOWNLOADED` limbo**: Using `FLEXIBLE` Play Core updates without handling `InstallStatus.DOWNLOADED` leaves the APK downloaded but never installed; prompt the user to restart and call `appUpdateManager.completeUpdate()`.
- **PiP `IllegalStateException` & `onUserLeaveHint` trap**: Calling `enterPictureInPictureMode()` without checking `FEATURE_PICTURE_IN_PICTURE` crashes on Android Go/TV/OEM builds, and triggering PiP unconditionally in `onUserLeaveHint()` fires during permission dialogs.
- **Compose `NavController` rapid double-tap crash**: Rapidly double-tapping a navigation button fires `navigate()` from the new destination and throws `IllegalArgumentException`; throttle clicks or verify `navController.currentDestination?.route` before navigating.
- **Audio focus `TRANSIENT_CAN_DUCK` total mute**: Treating `AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK` like `AUDIOFOCUS_LOSS` pauses playback during brief alerts; lower player volume (e.g., `0.2f`) on ducking and `pause()` only on full/transient loss.
- **Missing or updating System WebView crash**: Instantiating `WebView` or `CookieManager.getInstance()` when Android System WebView is disabled, missing, or mid-update throws `MissingWebViewPackageException`; guard with `runCatching` and degrade gracefully.
- **Zip Slip boundary in mobile archive updaters**: `newFile.canonicalPath.startsWith(targetDir.canonicalPath)` without a trailing `File.separator` allows path traversal; enforce `targetDir.canonicalPath + File.separator` prefix validation on extracted entries.
* **[In-App Review Quota Silent No-Op]**: Calling `ReviewManager.launchReviewFlow()` on a direct user CTA (e.g. 'Rate Us' button) or expecting a result indicating whether the user submitted a review fails silently when Play Store quota is exhausted -> Trigger `launchReviewFlow()` only after positive engagement milestones and never gate UI or rewards on its completion.
* **[QuickSettings TileService Null qsTile]**: Accessing `qsTile` or calling `qsTile.updateTile()` outside `onStartListening()` or `onClick()` throws `NullPointerException` because the tile binding is only active while Quick Settings is visible -> Guard `qsTile?.let { ... }` and refresh tile state inside `onStartListening()`.
