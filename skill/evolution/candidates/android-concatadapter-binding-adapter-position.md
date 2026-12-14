# ConcatAdapter Absolute vs Binding Adapter Position
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ConcatAdapter Absolute vs Binding Adapter Position]**: Using `holder.absoluteAdapterPosition` (or deprecated `adapterPosition`) inside a child adapter's click listener or `onBindViewHolder` when hosted in a `ConcatAdapter` indexes into the wrong list and causes `IndexOutOfBoundsException` -> Always use `holder.bindingAdapterPosition` (checking `!= RecyclerView.NO_POSITION`) when indexing into the child adapter's own dataset.
- **Source Context:** Generic Android RecyclerView ConcatAdapter indexing audit
- **Evidence:** `IndexOutOfBoundsException` in child adapter click handler when `absoluteAdapterPosition` includes preceding header adapter items.
