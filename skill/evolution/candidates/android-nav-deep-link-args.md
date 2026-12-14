# Navigation Deep Link Unsanitized Arguments Injection
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Navigation Deep Link Argument Injection]**: Consuming deep link arguments in Jetpack Navigation without nullability validation or type sanitization leads to ClassCastException or Intent redirection vulnerabilities. -> Validate and sanitize all NavBackStackEntry arguments against expected schema models before UI binding.
- **Source Context:** Jetpack Navigation deep link validation
- **Evidence:** Runtime exception and validation trace for android-nav-deep-link-args
