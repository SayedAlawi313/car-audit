# Room TypeConverter Non-Null Parameter Crash
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[Room TypeConverter Null Pointer Crash]**: Declaring Room @TypeConverter methods without handling null database column inputs throws NullPointerException during SQLite cursor hydration. -> Annotate TypeConverter input and output parameters with proper @Nullable or @NonNull annotations and handle null defaults.
- **Source Context:** Room database type converters
- **Evidence:** Runtime exception and validation trace for android-room-type-converter-nullability
