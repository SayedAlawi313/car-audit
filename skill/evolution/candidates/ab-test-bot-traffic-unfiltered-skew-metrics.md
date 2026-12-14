# Candidate: Unfiltered Bot Traffic Dilutes A/B Experiment Conversion Rates

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Including automated crawlers, uptime monitors, and headless scrapers in A/B experiment denominators dilutes true user conversion rates and triggers false SRM alerts. Filter known bot user-agents and require a human-interaction or JS-beacon signal before bucketing.
Source Context: Public web landing-page split testing pipeline
Evidence: A crawler spike hitting only the control URLs skews conversion denominators by several percentage points.
