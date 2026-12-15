# Candidate: Survey Response Bot Detection False Positive
Target: playbooks/knowledge-and-communication/research-and-analysis/surveys-and-quantitative-research.md
Rule: Combine timing analysis with honeypot verification before filtering survey responses to avoid flagging fast human respondents as bots.
Source Context: Quantitative research survey analytics engine
Evidence: Single metric speed thresholds discard valid responses from expert participants while missing sophisticated automated bot entries.
