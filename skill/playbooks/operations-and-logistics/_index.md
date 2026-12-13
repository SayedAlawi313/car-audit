# Operations and Logistics Playbook Router

Routes execution workflows, live events, travel, supply delivery, and community operations to subdomain routers.

| Subdomain | Scope | Router |
| :--- | :--- | :--- |
| Workflows & Processes | SOPs, approvals, no-code automations, support, QA, procurement, handovers, async cadences | `playbooks/operations-and-logistics/workflows-and-processes/_index.md` |
| Events & Travel | Conferences, offsites, private events, hybrid streams, complex travel, group expeditions, customs/packing | `playbooks/operations-and-logistics/events-and-travel/_index.md` |
| Supply & Delivery | Project launches, system cutovers, change rollouts, inventory/fulfillment, supplier risk, dispatch, BCP | `playbooks/operations-and-logistics/supply-and-delivery/_index.md` |
| Community & Moderation | Forum architecture, moderation policy, maintainer ops, ambassadors, trust/safety, hackathons, feedback | `playbooks/operations-and-logistics/community-and-moderation/_index.md` |

## Cross-Cutting Routing Notes

- **System Migrations & Cutovers**: Pair `playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md` with `playbooks/technology/software/data/migrations-and-backups.md` when schema/data backfills and operational cutover windows interact.
- **QA & Release Checklists**: Pair `playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md` with `playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md` and `automated-testing-and-qa.md` for end-to-end release readiness.
- **Procurement & Vendor RFPs**: Pair `playbooks/operations-and-logistics/workflows-and-processes/procurement-and-expense-workflows.md` with `playbooks/business-and-finance/org-and-governance/vendor-selection-and-rfps.md` when evaluating new vendors, PO approvals, and contract renewals.
