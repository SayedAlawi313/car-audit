# Candidate: Running npm install Instead of npm ci in CI Allows Transitive Drift

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Using `npm install` instead of `npm ci` in CI pipelines silently ignores `package-lock.json` integrity hashes when `package.json` ranges allow newer versions, enabling unreviewed transitive package updates. Always use `npm ci` (or `--frozen-lockfile`) in CI.
Source Context: Node.js continuous integration build pipeline
Evidence: Compromised minor/patch releases of transitive dependencies enter production builds despite a committed lockfile.
