# Barrier referencedIds
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Barrier referencedIds]**: Referencing parent or non-sibling IDs breaks barrier -> Only list IDs of sibling views in constraint_referenced_ids
- **Source Context:** Generic Android ConstraintLayout Barrier
- **Evidence:** Barrier collapses to 0 coordinates because referenced views are outside the scope
