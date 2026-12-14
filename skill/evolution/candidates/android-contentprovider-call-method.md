# ContentProvider call unsupported
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[ContentProvider call]**: Unimplemented call() throws UnsupportedOperationException -> Override call() or avoid invoking custom methods on remote providers
- **Source Context:** Generic Android ContentProvider IPC
- **Evidence:** java.lang.UnsupportedOperationException at android.content.ContentProvider.call
