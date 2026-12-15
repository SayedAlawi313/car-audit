# Candidate: Synchronous Third-Party Script in Head Blocks FCP
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Placing synchronous `<script src="...">` tags for analytics or chat widgets inside `<head>` without `async` or `defer` blocks HTML parsing and delays First Contentful Paint; add `defer` or load third-party scripts after hydration.
Source Context: Marketing site and web app document head
Evidence: Parser-blocking scripts halt DOM construction until network fetch and execution complete.
