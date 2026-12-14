# DragAndDropPermissions Outside ACTION_DROP
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[DragAndDropPermissions Outside ACTION_DROP]**: Calling `Activity.requestDragAndDropPermissions(DragEvent)` outside `DragEvent.ACTION_DROP` (such as in `ACTION_DRAG_STARTED` or asynchronously after `onDrag()` returns) returns `null`, causing subsequent `ContentResolver.openInputStream()` calls on dropped `ClipData` URIs to fail with `SecurityException` -> Call `requestDragAndDropPermissions(event)` synchronously inside the `DragEvent.ACTION_DROP` branch, check for `null`, and call `release()` once URI reading completes.
- **Source Context:** Generic Android drag-and-drop URI permission runtime audit
- **Evidence:** `SecurityException: Permission Denial: opening provider` when reading cross-app `ClipData` URIs without an active `DragAndDropPermissions` grant obtained during `ACTION_DROP`.
