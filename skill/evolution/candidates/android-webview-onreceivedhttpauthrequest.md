# WebViewClient.onReceivedHttpAuthRequest() Silently Cancelling HTTP Auth Challenges

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Override `WebViewClient.onReceivedHttpAuthRequest()` to prompt or supply credentials via `handler.proceed(user, pass)` when hosting pages that use HTTP Basic or Digest authentication.
- **Source Context:** Android `WebViewClient.onReceivedHttpAuthRequest()` (all Android API levels).
- **Evidence:** The default `onReceivedHttpAuthRequest()` implementation calls `handler.cancel()`, silently failing HTTP authentication challenges.
