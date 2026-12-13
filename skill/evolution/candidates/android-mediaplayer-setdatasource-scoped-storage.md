# MediaPlayer.setDataSource(context, fileUri) Failing Under Scoped Storage

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Pass `MediaStore` or `FileProvider` content URIs (or a `FileDescriptor`) rather than raw file URIs to `MediaPlayer.setDataSource(context, uri)` on API 24+ and API 29+.
- **Source Context:** Android `MediaPlayer.setDataSource(Context, Uri)` under Scoped Storage (API 24+ and API 29+).
- **Evidence:** Passing raw file URIs for shared or external media to `MediaPlayer.setDataSource(context, uri)` fails under Scoped Storage.
