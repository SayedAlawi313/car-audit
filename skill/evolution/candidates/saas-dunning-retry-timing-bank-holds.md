# Candidate: Dunning Retry Timing Repeats Issuer Holds

Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Retrying failed subscription charges on a fixed daily schedule can repeatedly collide with issuer batch holds; use processor-supported smart retries or vary retry timing across local business hours.
Source Context: SaaS subscription dunning and failed-payment recovery
Evidence: A fixed 24-hour retry interval can hit the same recurring issuer processing window; varying retry timing creates opportunities to retry outside that window.
