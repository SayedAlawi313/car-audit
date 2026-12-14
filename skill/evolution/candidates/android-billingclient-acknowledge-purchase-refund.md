# BillingClient Missing acknowledgePurchase 3-Day Refund
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[BillingClient Missing acknowledgePurchase 3-Day Refund]**: Granting entitlement on `PurchasesUpdatedListener` without calling `BillingClient.acknowledgePurchase()` (for non-consumables/subscriptions) or `consumeAsync()` (for consumables) causes Google Play to automatically refund and revoke the purchase after 3 days -> Acknowledge or consume every `Purchase.PurchaseState.PURCHASED` item (when `!purchase.isAcknowledged`) via `acknowledgePurchase()` or backend verification before finalizing entitlement.
- **Source Context:** Generic Android Google Play Billing Library audit
- **Evidence:** Unacknowledged `PURCHASED` transactions are automatically refunded by Google Play after 72 hours.
