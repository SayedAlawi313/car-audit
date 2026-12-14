# getSystemService Nullability
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getSystemService Null]**: Returns null if service not found -> Wrap cast in Objects.requireNonNull() or handle null check explicitly
- **Source Context:** Generic Android Context getSystemService
- **Evidence:** java.lang.NullPointerException: null cannot be cast to non-null type android.view.WindowManager
