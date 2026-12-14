# Candidate: Usage-Based Billing Aggregates Events by Ingestion Time Instead of Event Time

Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Attributing metered usage events to the billing period using server ingestion time instead of event occurrence time causes delayed retry batches to bill customers in the wrong month. Bucket usage by event timestamp with a defined late-arrival grace window.
Source Context: Usage-based SaaS metering pipeline invoicing monthly API calls
Evidence: A 2-hour ingestion backlog at month-end shifts thousands of events into the next billing cycle, causing customer invoice disputes.
