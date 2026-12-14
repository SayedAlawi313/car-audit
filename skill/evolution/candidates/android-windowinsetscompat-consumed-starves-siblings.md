# WindowInsetsCompat.CONSUMED Starves Sibling Views
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[WindowInsetsCompat.CONSUMED Starves Sibling Views]**: Returning `WindowInsetsCompat.CONSUMED` from `ViewCompat.setOnApplyWindowInsetsListener()` on a parent or sibling container on Android 11+ (API 30+) prevents remaining sibling views (such as bottom sheets, FABs, or nested fragments) from receiving system bar or IME insets -> Return the unconsumed `insets` (or only consume the specific inset types handled via `WindowInsetsCompat.Builder`) so sibling views still receive insets.
- **Source Context:** Generic Android WindowInsetsCompat dispatch audit
- **Evidence:** Sibling `BottomNavigationView` or `ComposeView` receives zero IME/navigation-bar insets when a sibling listener returns `WindowInsetsCompat.CONSUMED`.
