# LocationManager.requestLocationUpdates() on Background Thread Without Looper

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Pass an explicit `Looper` (such as `Looper.getMainLooper()`) or an `Executor` to `LocationManager.requestLocationUpdates()` when calling from a background thread.
- **Source Context:** Android `android.location.LocationManager.requestLocationUpdates()` (all Android API levels).
- **Evidence:** Calling `requestLocationUpdates(..., listener)` without a `Looper` on a background thread where `Looper.myLooper()` is `null` throws `RuntimeException: Can't create handler inside thread that has not called Looper.prepare()`.
