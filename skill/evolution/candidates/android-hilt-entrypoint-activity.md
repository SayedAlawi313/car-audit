# Hilt EntryPointAccessors
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Hilt EntryPoint]**: Accessing before onCreate() fails -> Call EntryPointAccessors.fromActivity after Activity.onCreate() is called
- **Source Context:** Generic Android Hilt Dependency Injection
- **Evidence:** java.lang.IllegalStateException: The component was not created. Check that you have added the HiltAndroidRule
