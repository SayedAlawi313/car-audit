# AGP 8.0+ android.nonFinalResIds=true Breaking Java switch on R.id

- **Target:** playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** Replace Java `switch` statements on `R.id.*` (or other `R.*` constants) with `if/else` chains when targeting AGP 8.0+, where `android.nonFinalResIds=true` is enabled by default.
- **Source Context:** Android Gradle Plugin (AGP) 8.0+ build configuration with Java source files.
- **Evidence:** AGP 8.0 enables `android.nonFinalResIds=true` by default, making `R.*` fields non-final; Java `switch (view.getId()) { case R.id.x: }` statements fail to compile with `constant expression required`.
