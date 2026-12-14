# ClipboardManager getPrimaryClip null
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ClipboardManager Null]**: getPrimaryClip returns null if clipboard is empty -> Null check before accessing clip items
- **Source Context:** Generic Android ClipboardManager
- **Evidence:** java.lang.NullPointerException: Attempt to invoke virtual method on a null object reference from getPrimaryClip()
