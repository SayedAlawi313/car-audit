# TextViewCompat AutoSize With wrap_content Width
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[TextViewCompat AutoSize With wrap_content Width]**: Enabling `TextViewCompat.setAutoSizeTextTypeWithDefaults()` (or `app:autoSizeTextType="uniform"`) on a `TextView` with `layout_width="wrap_content"` or `layout_height="wrap_content"` causes unpredictable text-size jumps or prevents shrinking -> Use fixed, `match_parent`, or `0dp` (constrained) dimensions when auto-sizing text.
- **Source Context:** Generic Android TextViewCompat auto-sizing layout audit
- **Evidence:** Auto-sizing `TextView` with `wrap_content` fails to shrink text to fit parent bounds.
