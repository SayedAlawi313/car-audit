# Candidate: Webhook Signature Comparison Timing Attack
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Validating incoming webhook HMAC signature headers using standard string equality operators exposes timing side-channel leaks. Compare signature strings using constant-time string comparison methods.
Source Context: Third-party webhook receiver handler
Evidence: Webhook signature verification leaks character match timing data when using standard equality operator
