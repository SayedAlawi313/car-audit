# Frontend Debounce Stale Closure

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Creating a debounced search handler inside a component without ref-wrapping state captures initial closure values -> Store mutable state in useRef or update dependency arrays correctly.
Source Context: Frontend UI search input debounce optimization audit
Evidence: Debounced search requests continuously query with obsolete query parameters captured during initial render closure.
