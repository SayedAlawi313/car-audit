# ChipGroup Programmatic Check Triggers Listener
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ChipGroup Programmatic Check Triggers Listener]**: Calling `chipGroup.check(id)` or `clearCheck()` while `OnCheckedStateChangeListener` is attached fires the listener synchronously as if the user tapped a chip, triggering redundant network/state updates or infinite loops -> Guard state updates by temporarily detaching the listener, checking `chip.isPressed`, or comparing against the current state before dispatching side effects.
- **Source Context:** Generic Android Material ChipGroup selection-listener audit
- **Evidence:** `setOnCheckedStateChangeListener` fires during `bind()`/`render()` when `chipGroup.check(selectedId)` is called programmatically.
