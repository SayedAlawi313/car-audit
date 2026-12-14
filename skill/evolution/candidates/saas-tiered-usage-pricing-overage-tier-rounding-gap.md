# Candidate: SaaS Tiered Usage Pricing Overage Tier Rounding Gap

Target: playbooks/business-and-finance/strategy-and-product/pricing-and-packaging.md
Rule: When defining tiered usage-based pricing models, failing to specify fractional unit rounding rules across tier thresholds creates invoice calculation discrepancies; define explicit ceiling or floor rounding rules for usage metrics.
Source Context: Usage-based billing calculator and plan tier enforcement engine
Evidence: High-volume customer invoice failed reconciliation due to floating point rounding mismatches across usage tiers.
