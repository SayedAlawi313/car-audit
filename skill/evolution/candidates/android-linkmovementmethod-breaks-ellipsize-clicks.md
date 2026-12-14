# TextView LinkMovementMethod Breaks Ellipsize and Clicks
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[TextView LinkMovementMethod Breaks Ellipsize and Clicks]**: Setting `textView.movementMethod = LinkMovementMethod.getInstance()` enables scrolling inside `TextView`, which breaks `android:ellipsize="end"` and consumes touch events so parent `OnClickListener`s on `RecyclerView` items stop firing -> Use `LinkMovementMethod` only when clickable spans are required, and use a custom `MovementMethod` or `TextView` click-forwarding when parent item clicks or `ellipsize` must remain intact.
- **Source Context:** Generic Android TextView LinkMovementMethod touch and ellipsize audit
- **Evidence:** `RecyclerView` row `OnClickListener` stops receiving taps on `TextView` areas once `LinkMovementMethod.getInstance()` is attached.
