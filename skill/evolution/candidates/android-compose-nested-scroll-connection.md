# NestedScrollConnection preScroll
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[preScroll Return]**: Returning non-zero when not consuming scroll breaks child -> Return Offset.Zero in onPreScroll if ignoring gesture
- **Source Context:** Generic Android Compose NestedScroll
- **Evidence:** Child LazyColumn cannot be scrolled because parent NestedScrollConnection consumed all delta
