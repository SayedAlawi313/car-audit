# SubscriptionManager getActiveSubscriptionInfoList Permission and Null
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[SubscriptionManager getActiveSubscriptionInfoList Permission and Null]**: Calling `SubscriptionManager.getActiveSubscriptionInfoList()` without `READ_PHONE_STATE` throws `SecurityException`, and when no SIM is inserted or airplane mode is active it returns `null` rather than an empty list -> Request `READ_PHONE_STATE` before querying `SubscriptionManager`, and handle a `null` return with `orEmpty()`.
- **Source Context:** Generic Android SubscriptionManager multi-SIM audit
- **Evidence:** `SecurityException` or `NullPointerException` when iterating `getActiveSubscriptionInfoList()` on Wi-Fi-only or SIM-less devices.
