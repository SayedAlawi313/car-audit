# Candidate: Prohibit Uncorrected Early Stopping in Split Experiments

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md

Rule: Commit to a fixed sample size or use always-valid sequential testing bounds before launching an experiment rather than stopping as soon as a daily p-value crosses 0.05, because repeated peeking inflates the false-positive rate well above the nominal alpha.

Source Context: technology data-and-science ab-testing-and-experimentation

Evidence: Observed in product experiment reviews where teams shipped neutral features after stopping tests early on transient p-value dips.
