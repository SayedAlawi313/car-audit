# Candidate: Array Index Key Corrupted State on List Reorder
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Using array indices as React `key` props in dynamic, reorderable, or filterable lists binds child component state to positional slots instead of items; use a stable unique entity ID for `key`.
Source Context: Editable table or sortable list UI
Evidence: Deleting or prepending an item shifts indices and leaves uncontrolled input values attached to the wrong row.
