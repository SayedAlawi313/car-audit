# Google Play Filtering Out Front-Camera-Only Devices via FEATURE_CAMERA vs FEATURE_CAMERA_ANY

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Google Play Filtering Out Front-Camera-Only Devices via FEATURE_CAMERA vs FEATURE_CAMERA_ANY]**: Declaring `<uses-feature android:name="android.hardware.camera" />` (without `any` or `required="false"`) implies a rear-facing camera and causes Google Play to block installation on Chromebooks or tablets that only have a front/external camera -> Declare `<uses-feature android:name="android.hardware.camera.any" android:required="false" />` and check `packageManager.hasSystemFeature(PackageManager.FEATURE_CAMERA_ANY)` at runtime.
- **Source Context:** Generic Android manifest uses-feature camera audit
- **Evidence:** Declaring `android.hardware.camera` without `.any` or `required="false"` blocks installation on front-camera-only devices
