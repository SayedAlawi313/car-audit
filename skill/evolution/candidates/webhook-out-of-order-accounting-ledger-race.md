# Candidate: Payment Webhook Out-Of-Order Event Accounting Ledger Race Condition

Target: playbooks/business-and-finance/finance-and-economics/accounting-tax-and-fintech-compliance.md
Rule: Processing payment gateway webhooks out of order (e.g., refund events arriving prior to payment capture events) creates negative account balance discrepancies when handlers assume strictly sequential delivery. Enforce event sequence timestamps and use idempotent event-sourcing ledger posting locks.
Source Context: Payment gateway webhook accounting reconciliation handler
Evidence: Refund events processed prior to payment capture cause negative balance entries and reconciliation audit failures in multi-currency ledger jobs.
