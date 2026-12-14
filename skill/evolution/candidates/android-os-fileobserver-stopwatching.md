# FileObserver stopWatching GC
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[FileObserver GC]**: FileObserver stops firing if garbage collected -> Keep a strong reference to FileObserver while actively watching
- **Source Context:** Generic Android FileObserver
- **Evidence:** File modification events stop triggering randomly after a few minutes
