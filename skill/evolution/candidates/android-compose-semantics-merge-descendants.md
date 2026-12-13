# Compose TalkBack Fragmented Focus Without semantics(mergeDescendants = true)

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose TalkBack Fragmented Focus Without semantics(mergeDescendants = true)]**: Non-clickable container layouts (`Row`, `Column`) holding multiple text/icon children create separate nodes in the Compose semantics tree, forcing TalkBack users to swipe through each child individually -> Apply `Modifier.semantics(mergeDescendants = true) {}` on the logical group container (or `clearAndSetSemantics` when replacing child descriptions) so screen readers announce the group as a single focused unit.
- **Source Context:** Generic Android Jetpack Compose accessibility semantics audit
- **Evidence:** Non-clickable Compose containers without `semantics(mergeDescendants = true)` expose separate semantics nodes, fragmenting TalkBack swipe navigation
