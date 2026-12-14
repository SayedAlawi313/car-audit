# ActivityResultLauncher Lifecycle Crash
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ActivityResult Registration]**: Registering launcher after STARTED crashes -> Always register ActivityResultLauncher in onCreate/onAttach
- **Source Context:** Generic Android Activity Result API
- **Evidence:** java.lang.IllegalStateException: LifecycleOwner is attempting to register while current state is RESUMED
