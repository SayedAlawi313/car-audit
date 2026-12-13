# CameraX VideoRecordEvent.Finalize Silent Error Without hasError() Check

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[CameraX VideoRecordEvent.Finalize Silent Error Without hasError() Check]**: Treating every `VideoRecordEvent.Finalize` event as a successful recording without checking `event.hasError()` reads an invalid `outputResults.outputUri` on `ERROR_INSUFFICIENT_STORAGE` or `ERROR_NO_VALID_DATA` -> Always check `if (!event.hasError())` before accessing `event.outputResults.outputUri`, and inspect `event.error` and `event.cause` on failure.
- **Source Context:** Generic Android CameraX VideoRecordEvent.Finalize runtime audit
- **Evidence:** Reading `outputResults.outputUri` from `VideoRecordEvent.Finalize` without checking `event.hasError()` silently uses invalid URIs on recording errors
