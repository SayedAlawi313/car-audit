# Candidate: Sybil Attack Disposable Email Domain Bypass

Target: playbooks/operations-and-logistics/community-and-moderation/trust-and-safety-abuse-loops.md
Rule: When mitigating automated account creation abuse loops, validating email domain syntax without checking dynamic disposable email provider lists allows attackers to generate thousands of bot accounts; integrate real-time disposable email verification APIs.
Source Context: Community trust and safety user registration abuse detection system
Evidence: Bot network created 10,000 spam accounts using newly registered throwaway email domains that bypassed static MX record checks.
