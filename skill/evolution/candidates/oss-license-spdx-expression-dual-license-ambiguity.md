# Candidate: OSS License SPDX Expression Dual License Ambiguity

Target: playbooks/business-and-finance/legal-and-risk/open-source-licensing-and-governance.md
Rule: When declaring open source package license metadata, using comma-separated strings instead of valid SPDX expressions creates automated compliance scanner ambiguity; validate all package metadata against standard SPDX license expression syntax.
Source Context: Open source software dependency inventory and SBOM compliance scanner
Evidence: Automated SBOM audit flagged license violation due to malformed non-SPDX dual-license string in package manifest.
