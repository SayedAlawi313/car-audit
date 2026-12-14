# Compose Custom Lists and Grids Missing CollectionInfo Semantics

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `collectionInfo` on the container and `collectionItemInfo` on each item for non-Lazy custom list or grid Composables.
- **Source Context:** Jetpack Compose UI Semantics `CollectionInfo` and `CollectionItemInfo` (all Android API levels).
- **Evidence:** Custom non-Lazy list or grid Composables without `collectionInfo` and `collectionItemInfo` prevent TalkBack from announcing item count and position.
