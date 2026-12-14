# Gson `TypeToken` generic signature erasure
- **Target:** `skill/playbooks/technology/software/mobile/proguard-r8-rules.md`
- **Rule:** * **[Gson `TypeToken` generic signature erasure]**: - **Gson `TypeToken` generic signature erasure**: R8 strips generic `Signature` attributes by default, causing `TypeToken<List<MyModel>>` to deserialize as `LinkedTreeMap` and throw `ClassCastException` in release builds; add `-keepattributes Signature` in `proguard-rules.pro`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
