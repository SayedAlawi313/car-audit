# ViewCompat OnReceiveContentListener Unhandled URI Permission
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[ViewCompat OnReceiveContentListener Unhandled URI Permission]**: Implementing `OnReceiveContentListener` via `ViewCompat.setOnReceiveContentListener()` to accept pasted or dropped `content://` URIs without reading them synchronously or retaining `DragAndDropPermissions` / `ContentResolver` access fails with `SecurityException` when processed asynchronously -> Read or copy URI streams into app-private storage before returning `remaining` from `onReceiveContent()`.
- **Source Context:** Generic Android rich-content paste and drag-drop audit
- **Evidence:** `SecurityException: Permission Denial` when a background coroutine reads a pasted `ClipData` URI after `onReceiveContent()` has already returned.
