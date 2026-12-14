# NavArgs from SavedStateHandle
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[SavedState NavArgs]**: NavArgs may not exist if ViewModel created outside graph -> Check savedStateHandle.contains() before extracting args
- **Source Context:** Generic Android Jetpack Navigation ViewModels
- **Evidence:** java.lang.IllegalArgumentException: Required argument id is missing and does not have an android:defaultValue
