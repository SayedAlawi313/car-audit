# Candidate: Reusing Experiment Salt Causes Carryover Bias Between Sequential Tests

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Hashing users into A/B buckets with the same static `experiment_salt` across sequential tests assigns the exact same users to treatment every time, compounding carryover bias. Generate a fresh unique `experiment_id` salt per experiment.
Source Context: Sequential product experimentation bucketing service
Evidence: Users repeatedly placed in treatment variants exhibit skewed baseline behavior compared to control.
