# RecyclerView setHasFixedSize With wrap_content
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[RecyclerView setHasFixedSize With wrap_content]**: Calling `recyclerView.setHasFixedSize(true)` when the `RecyclerView` uses `wrap_content` or changes its own dimensions on adapter updates skips `requestLayout()`, causing clipped or stale container bounds -> Only call `setHasFixedSize(true)` when the `RecyclerView` size is independent of adapter item count/content.
- **Source Context:** Generic Android RecyclerView measurement audit
- **Evidence:** `RecyclerView` with `wrap_content` and `setHasFixedSize(true)` fails to resize when items are inserted or removed.
