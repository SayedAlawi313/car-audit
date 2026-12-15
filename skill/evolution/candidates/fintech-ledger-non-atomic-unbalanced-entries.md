# Candidate: Double-Entry Ledger Allows Unbalanced Entries Without Atomic Check

Target: playbooks/business-and-finance/finance-and-economics/accounting-tax-and-fintech-compliance.md
Rule: Inserting debit and credit ledger rows in separate non-atomic statements without enforcing a zero-sum constraint per `journal_entry_id` allows partial failures to unbalance the books. Wrap every journal entry in a database transaction and verify `SUM(amount) = 0`.
Source Context: Fintech wallet or internal accounting ledger service
Evidence: A process crash between debit and credit inserts leaves orphaned funds that break daily reconciliation.
