# Compose LinkAnnotation UriHandler Crash on Unhandled URIs

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Wrap `LocalUriHandler.current.openUri()` in a `try/catch (IllegalArgumentException)` or provide a custom `LinkInteractionListener` on `LinkAnnotation.Url` when rendering untrusted or dynamic links.
- **Source Context:** Jetpack Compose `AnnotatedString` with `LinkAnnotation.Url` (Compose Foundation / UI Text 1.7+, all Android API levels).
- **Evidence:** `LinkAnnotation.Url` delegates to `LocalUriHandler.current.openUri(url)`, which throws `IllegalArgumentException` if no `Activity` can handle the URI scheme or if the URL is malformed, crashing the app on tap.
