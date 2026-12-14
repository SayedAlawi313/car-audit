# OkHttp HttpLoggingInterceptor BODY in Release
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[OkHttp HttpLoggingInterceptor BODY in Release]**: Leaving `HttpLoggingInterceptor` at `Level.BODY` in release builds leaks `Authorization` tokens, cookies, and PII to Logcat; gate `Level.BODY` behind `BuildConfig.DEBUG` and call `redactHeader("Authorization")` / `redactHeader("Cookie")`.
- **Source Context:** Generic Android OkHttp logging security (PR #102)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
