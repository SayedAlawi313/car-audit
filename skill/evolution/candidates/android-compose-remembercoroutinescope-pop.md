# Compose rememberCoroutineScope() Cancelling Persistence Work on Navigation Pop

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `viewModelScope` or an application-scoped coroutine instead of `rememberCoroutineScope()` for persistence, upload, or network work that must survive `popBackStack()`.
- **Source Context:** Jetpack Compose Runtime `rememberCoroutineScope()` (all Android API levels).
- **Evidence:** Coroutines launched via `rememberCoroutineScope()` are cancelled as soon as the Composable leaves composition, cancelling in-flight save or upload operations mid-flight when navigating back.
