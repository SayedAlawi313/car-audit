# TileService.getQsTile() Returning null Outside Active Listening Window

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always null-check `TileService.getQsTile()` before reading or updating tile state, as it returns `null` outside `onStartListening()`..`onStopListening()` or when the tile is not added to Quick Settings.
- **Source Context:** Android `TileService.getQsTile()` (API 24+).
- **Evidence:** Dereferencing `qsTile` without a null check throws `NullPointerException` when `TileService` is triggered outside the active listening window.
