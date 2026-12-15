# Candidate: Next.js Static Generation Timeout During Large Database Snapshot Seeding

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Executing heavy database queries inside `getStaticPaths` during Next.js builds exceeds default serverless execution timeouts -> Implement incremental static regeneration (ISR) or build-time query caching.
Source Context: Next.js static site generation and build performance audit
Evidence: Build failure with `Task timed out after 60 seconds` during static path generation.
