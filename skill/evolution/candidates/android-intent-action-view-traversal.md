# Intent ACTION_VIEW FileUriExposed
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[FileUriExposedException]**: Passing file:// URI to external app crashes -> Use FileProvider to generate content:// URIs for ACTION_VIEW
- **Source Context:** Generic Android Intent IPC URI
- **Evidence:** android.os.FileUriExposedException: file:///storage/emulated/0/Download/test.pdf exposed beyond app through Intent.getData()
