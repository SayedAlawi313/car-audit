# Candidate: React Array Index Key Corrupts State on List Reorder

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Using the array `index` as a React `key` on a list that supports sorting, filtering, insertion, or deletion causes React to reuse stale component state and DOM inputs on the wrong item. Always use a stable unique item identifier as `key`.
Source Context: Interactive React list or form table with item reordering
Evidence: Deleting the first row shifts indices so the second item inherits the first row's uncontrolled input value or local state.
