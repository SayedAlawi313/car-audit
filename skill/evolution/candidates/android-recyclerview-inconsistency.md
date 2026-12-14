# RecyclerView Inconsistency Detected Crash
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[RecyclerView Inconsistency Detected Crash]**: Modifying the backing list of a `RecyclerView.Adapter` from a background thread while the UI is scrolling throws `InconsistencyDetectedException` -> Always apply list updates using `DiffUtil` on the main thread via `submitList()` in a `ListAdapter`.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.IndexOutOfBoundsException: Inconsistency detected. Invalid view holder adapter position
