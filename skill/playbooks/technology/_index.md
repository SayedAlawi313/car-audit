# Technology Playbook Router

Routes software engineering, AI systems, data science, hardware/robotics, and interactive games to subdomain playbook routers.

| Subdomain | Router Path | Covers |
|---|---|---|
| Software Engineering | `playbooks/technology/software/_index.md` | Backend APIs, databases, frontend, mobile, infra/SRE, appsec |
| AI & Prompts | `playbooks/technology/ai-and-prompts/_index.md` | Agent skills, MCP tools, multi-agent orchestration, RAG, specs, evals |
| Data & Science | `playbooks/technology/data-and-science/_index.md` | ML training, inference serving, A/B tests, BI dashboards, Monte Carlo, reproducibility |
| Hardware & Robotics | `playbooks/technology/hardware-and-robotics/_index.md` | Embedded RTOS, IoT/OTA, PCB power/thermal, BOM/DFM, robotics safety, homelab |
| Games & Interactive | `playbooks/technology/games-and-interactive/_index.md` | Netcode, matchmaking, anti-cheat, core loops, economy, level design, tabletop, TTRPG |

## Cross-Cutting Routing Notes

- **Spreadsheets & Financial Models**: Pair `playbooks/technology/software/data/spreadsheets-and-models.md` with `playbooks/business-and-finance/finance-and-economics/_index.md` when auditing financial forecasts, unit economics, or cap table models.
- **Homelab & Local Networking**: Pair `playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md` with `playbooks/technology/software/infra-and-sre/_index.md` (especially `networking-dns-and-tls.md` and `containers-and-k8s.md`) for self-hosted ingress, DNS, and TLS.
- **System Cutovers & DB Migrations**: Pair `playbooks/technology/software/data/migrations-and-backups.md` with `playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md` for live cutover runbooks and rollback timing.
- **Release Checklists & CI/CD**: Pair `playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md` with `playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md` for human sign-off gates alongside automated pipelines.
