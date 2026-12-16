# Candidate: Unused Route Bundle Loading
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use React.lazy or dynamic import for route components to split the bundle and defer loading of hidden pages.
Source Context: Router configuration
Evidence: Initial page load fetched 2MB of JS for an admin dashboard the user could not see.
