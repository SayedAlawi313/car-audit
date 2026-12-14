# IPC `BadParcelableException` `ClassLoader` mismatch
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[IPC `BadParcelableException` `ClassLoader` mismatch]**: - **IPC `BadParcelableException` `ClassLoader` mismatch**: Calling legacy `intent.getParcelableExtra(key)` across processes can deserialize with `BootClassLoader` and throw `BadParcelableException`; use `IntentCompat.getParcelableExtra(intent, key, MyClass::class.java)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
