# Compose mutableStateOf(mutableListOf()) Silent Recomposition Miss

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose mutableStateOf(mutableListOf()) Silent Recomposition Miss]**: Wrapping a standard `MutableList` in `remember { mutableStateOf(mutableListOf()) }` and mutating it in-place (`.add()`, `.remove()`) does not change the object reference, so Compose skips recomposition and UI fails to update -> Use `remember { mutableStateListOf<T>() }` (`SnapshotStateList`) for in-place observable mutations, or reassign a new immutable `List` copy on every update.
- **Source Context:** Generic Android Jetpack Compose SnapshotStateList runtime audit
- **Evidence:** In-place mutation of `mutableStateOf(mutableListOf())` preserves the list reference, causing Compose to skip recomposition
