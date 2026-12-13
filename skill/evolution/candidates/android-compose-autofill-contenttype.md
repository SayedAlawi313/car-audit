# Compose Autofill Semantics via ContentType and LocalAutofillManager.commit()

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Autofill Semantics via ContentType and LocalAutofillManager.commit()]**: Compose `TextField`s do not participate in system Autofill or credential saving unless semantic `contentType` is set, and single-screen/in-place login flows may not trigger save prompts without explicit commit -> Annotate fields with `Modifier.semantics { contentType = ContentType.Password }` (or `ContentType.EmailAddress + ContentType.UserName`) and call `LocalAutofillManager.current?.commit()` on form submission.
- **Source Context:** Generic Android Jetpack Compose Autofill runtime audit
- **Evidence:** Compose `TextField`s without `contentType` semantics or `LocalAutofillManager.current?.commit()` fail to trigger system Autofill and save prompts
