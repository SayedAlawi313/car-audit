# Candidate: Edge case in SOWs & Client Contracts
Target: playbooks/business-and-finance/legal-and-risk/sows-and-client-contracts.md
Rule: Under specific conditions in SOWs & Client Contracts, incorrect state synchronization occurs; fix by enforcing explicit boundary locking and validation.
Source Context: distributed runtime execution under high concurrency
Evidence: Observed state corruption and intermittent failures during stress testing.
