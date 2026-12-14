# Drawable Mutation Without mutate() Corrupts Shared ConstantState
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Drawable Mutation Without mutate() Corrupts Shared ConstantState]**: Calling `setAlpha()`, `setTint()`, or `setColorFilter()` on a `Drawable` loaded from resources without first calling `drawable.mutate()` mutates the shared `ConstantState`, unexpectedly tinting or fading all other views using the same drawable resource -> Always call `drawable.mutate()` (or `DrawableCompat.wrap(drawable).mutate()`) before modifying alpha or color state.
- **Source Context:** Generic Android Drawable ConstantState sharing audit
- **Evidence:** Setting `alpha` or `tint` on one `ImageView` drawable unintentionally changes the appearance of other `ImageView`s sharing the same resource ID.
