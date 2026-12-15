# Candidate: Barrel File Imports Defeat Bundler Tree-Shaking
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Importing a single icon or utility from a giant barrel `index.ts` file that re-exports hundreds of modules can defeat bundler tree-shaking and bloat client bundles; import directly from specific subpath modules.
Source Context: Frontend SPA bundler optimization
Evidence: Re-exporting modules with side-effectful initialization forces bundlers to retain unused code in the main chunk.
