# Compose Custom Grid Items Missing CollectionItemInfo Semantics

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { collectionItemInfo = CollectionItemInfo(rowIndex, rowSpan, columnIndex, columnSpan) }` to items inside custom non-Lazy grid or list Composables.
- **Source Context:** Jetpack Compose UI Semantics `CollectionItemInfo` (all Android API levels).
- **Evidence:** Custom non-Lazy grid or list items without `CollectionItemInfo` prevent TalkBack from announcing row and column coordinates.
