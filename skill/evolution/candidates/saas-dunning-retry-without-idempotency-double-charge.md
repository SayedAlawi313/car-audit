# Candidate: Dunning Retry Without Idempotency Key Double-Charges Customers

Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Retrying failed subscription invoice payments after a gateway timeout without a deterministic idempotency key per invoice-attempt can charge the customer multiple times. Scope idempotency keys to `(invoice_id, attempt_number)` and reconcile pending states before retrying.
Source Context: SaaS subscription billing and automated dunning recovery job
Evidence: Network timeouts during payment capture leave the charge succeeded at the processor while the dunning worker schedules a duplicate retry.
