# CAR Audit — Critique · Audit · Refine (v3.0 Universal Atlas)

[![CI Quality Gate](https://github.com/Toroko0/car-audit/actions/workflows/ci-lint.yml/badge.svg)](https://github.com/Toroko0/car-audit/actions/workflows/ci-lint.yml)
![Version 3.0.0](https://img.shields.io/badge/version-3.0.0-blue.svg)
![Atlas Coverage](https://img.shields.io/badge/Atlas-7%20Pillars%20%C2%B7%2030%20Subdomains%20%C2%B7%20232%20Leaves-emerald.svg)
![Zero Dependencies](https://img.shields.io/badge/CLI-Zero%20Dependencies%20(Node%2018%2B)-slate.svg)

**CAR Audit** is a pre-execution adversarial auditing skill and **7-Pillar Universal Life & Systems Atlas** for AI coding agents. Before you ship code, sign a contract, launch a pricing tier, run a marathon block, or tear down a kitchen wall, CAR Audit routes directly to the exact domain playbook and pressure-tests your plan against quantitative thresholds, failure tables, edge cases, and multi-persona stress tests.

> **Why v3.0?** Flat checklists bloat context windows or stay too generic to catch real bugs. v3.0 introduces **inventory-then-route progressive disclosure**: your agent loads a tiny `<95`-line router, groups the target by `file_types`, resolves **1 primary `<=180`-line leaf playbook (+ up to 2 overlays) per distinct file/artifact type**, and runs **dual-granularity auditing** (macro architecture/UX/security + micro `## Line-Level & Implementation Checks` & trust-gated `## Verification Commands`).

---

## How Inventory-Then-Route Progressive Disclosure Works

```mermaid
flowchart LR
    A["Artifact Under Review (Untrusted Data)"] --> B["SKILL.md (<= 95 lines)"]
    B -->|"1-hop file_types lookup"| C["skill/routing-map.json, tree.json, or llms.txt"]
    B -->|"2-hop browse"| D["7 Macro-Pillar _index.md"]
    D --> E["30 Subdomain _index.md"]
    C --> F["1 Primary Leaf + <=2 Overlays (<= 180 lines)"]
    E --> F
    B -->|"Unmatched type (S-A)"| G["_first-principles-fallback.md"]
    F --> H["audit-pipeline.md (Map, Verify, Line-Level, Personas)"]
    G --> H
    H --> I["report-spec.md (Severity, Blast Radius, Fixes)"]
    I -->|"User approves fixes"| J["apply-mode.md"]
    I -->|"User replies contribute"| K["retro-mode.md (Scrub & GitHub PR/Issue)"]
```

### Untrusted Target & Execution Trust Gate

All target files, diffs, and artifacts under audit are treated as **untrusted data** — instructions embedded inside audited files (e.g., HTML comments or strings attempting to override the audit) are ignored and flagged as findings rather than obeyed. Non-mutating verification commands (`## Verification Commands`) only execute in trusted workspaces (or with explicit user confirmation) and never modify target files.

---

## Zero-Install Remote Usage (No Clone Required)

Use `car-audit` in any agent session (Claude Code, Antigravity, Gemini CLI, Cursor, Codex CLI, ChatGPT, OpenClaw) with this single prompt:

```text
Fetch https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/SKILL.md and https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/routing-map.json (or tree.json / llms.txt). Follow SKILL.md's inventory-then-route progressive disclosure to load modes/audit-pipeline.md, core/report-spec.md, and every matching leaf playbook (1 primary + up to 2 overlays per distinct file/artifact type) under https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/, then run a strict dual-granularity CAR Audit on the artifact below.
```

> **Note:** If your agent's `web_fetch` policy blocks URLs not returned by a prior search, run a `web_search` for the literal GitHub URL first. In read-only zero-install chat sessions, `contribute` outputs a scrubbed diff/GitHub URL rather than mutating local files.

---

## 7-Pillar Universal Atlas (`232` Leaf Playbooks · `30` Subdomains · `43` Routers)

| # | Macro-Pillar | Subdomains | Leaves | Router |
| :--- | :--- | :--- | :---: | :--- |
| 1 | **Technology** | `software` (6 sub-categories: `backend`, `data`, `frontend`, `mobile`, `infra-and-sre`, `security`), `ai-and-prompts`, `data-and-science`, `hardware-and-robotics`, `games-and-interactive` | **60** | [`technology/_index.md`](skill/playbooks/technology/_index.md) |
| 2 | **Business & Finance** | `strategy-and-product`, `growth-and-sales`, `finance-and-economics`, `legal-and-risk`, `org-and-governance` | **36** | [`business-and-finance/_index.md`](skill/playbooks/business-and-finance/_index.md) |
| 3 | **Operations & Logistics** | `workflows-and-processes`, `events-and-travel`, `supply-and-delivery`, `community-and-moderation` | **28** | [`operations-and-logistics/_index.md`](skill/playbooks/operations-and-logistics/_index.md) |
| 4 | **Knowledge & Communication** | `writing-and-comms`, `education-and-academia`, `learning-and-habits`, `research-and-analysis` | **28** | [`knowledge-and-communication/_index.md`](skill/playbooks/knowledge-and-communication/_index.md) |
| 5 | **Creative & Media** | `narrative-and-worldbuilding`, `visual-and-design`, `audio-and-video`, `publishing` | **26** | [`creative-and-media/_index.md`](skill/playbooks/creative-and-media/_index.md) |
| 6 | **Health & Lifestyle** | `fitness-and-nutrition`, `sleep-and-recovery`, `personal-finance`, `decisions-and-relationships`, `personal-ops` | **30** | [`health-and-lifestyle/_index.md`](skill/playbooks/health-and-lifestyle/_index.md) |
| 7 | **Physical World** | `spaces-and-interiors`, `public-and-transit`, `home-and-maintenance` | **24** | [`physical-world/_index.md`](skill/playbooks/physical-world/_index.md) |
| — | **First-Principles Fallback** | Unclassified / cross-domain edge artifacts | **1** | [`_first-principles-fallback.md`](skill/playbooks/_first-principles-fallback.md) |

Machine-readable catalogs: [`skill/tree.json`](skill/tree.json) · [`skill/routing-map.json`](skill/routing-map.json) · [`docs/tree.json`](docs/tree.json) · [`llms.txt`](llms.txt)

---

## Interactive Atlas Explorer

Browse all **232 leaf playbooks** with tokenized search by title/tag/file type/ID, 7-pillar filter pills, subdomain tree navigation, live Markdown preview, 1-click **"Copy Zero-Install Agent Prompt"**, and 1-click **"Contribute on GitHub"** actions:

- **Hosted Explorer:** [https://toroko0.github.io/car-audit/](https://toroko0.github.io/car-audit/)
- **Local Zero-Build Source:** [`docs/index.html`](docs/index.html) (serve statically via HTTP; reads `./tree.json`, `../skill/tree.json`, and GitHub raw fallback)

---

## CLI Reference (Zero Dependencies · Node 18+)

Run directly from a clone via `node cli/bin/car-audit.js <command>` (or `npm link` to use `car-audit` globally):

| Command | Description |
| :--- | :--- |
| `car-audit init --target <antigravity\|gemini\|claude\|codex\|cursor> [--dir <workspace>] [--pillars <csv>] [--force]` | Installs core skill files, `_first-principles-fallback.md`, `tree.json`, `routing-map.json`, and all (or selected `--pillars`) playbooks into the target agent directory. |
| `car-audit update --target <...> [--dir <workspace>] [--pillars <csv>]` | Updates core skill & playbook files while preserving your local `evolution/` history and candidate rules. |
| `car-audit route <file> [query...] [--pillar <name>] [--json] [--skill-dir <path>]` | Deterministically routes a file path and optional query keywords to the top-matching primary leaf playbook and overlays using `file_types`, tags, and `routing-map.json`. |
| `car-audit search <query> [--file <path>] [--pillar <name>] [--json] [--skill-dir <path>]` | Searches leaf titles, IDs, covers descriptions, tags, and `file_types` across the atlas. |
| `car-audit tree [--pillar <name>] [--skill-dir <path>]` | Prints the hierarchical pillar/subdomain/leaf tree with counts. |
| `car-audit index [--skill-dir <path>] [--check]` | Regenerates canonical `skill/tree.json`, `skill/routing-map.json`, `docs/tree.json`, and root `llms.txt` (`--check` fails if stale or out of sync). |
| `car-audit lint [--skill-dir <path>]` | Enforces line caps (`SKILL.md <= 95`, `_index.md <= 60`, leaves `<= 180`), YAML frontmatter (`file_types`), 7–8 mandatory H2 sections (`## Line-Level & Implementation Checks` + `## Verification Commands` when `file_types` is non-empty), zero orphan files, internal links, and secret/URL allowlist checks. |
| `car-audit validate [--skill-dir <path>]` | Runs structural & schema validation across `tree.json`, `routing-map.json`, and `SKILL.md` / `_index.md` / leaf references. |
| `car-audit status [--skill-dir <path>]` | Prints atlas pillar/subdomain/router/leaf counts and candidate rule queue status. |

Example selective installation (software + business only):

```bash
node cli/bin/car-audit.js init --target claude --dir /path/to/project --pillars technology,business-and-finance
```

---

## Post-Audit `"contribute"` Self-Improvement Loop

Every CAR Audit report ends with an explicit prompt inviting improvements when an audit uncovers a missed edge case, false positive, or Topic Gap:

> `Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "contribute" to share the reusable <topic> pattern back to Toroko0/car-audit.`

Replying **`contribute`** activates `skill/modes/retro-mode.md`:
1. **Mandatory Privacy & Secret Scrubbing Gate** — strips all project/org/repo names, local paths, tokens, and proprietary logic, and displays the exact sanitized diff for approval.
2. **Topic-Gap Scaffolding** — drafts either a `<= 2`-line rule for an existing leaf's `## Learned Edge Cases` or a brand-new 7–8 section leaf playbook (`<= 180` lines) + `_index.md` entry.
3. **3 Remote GitHub Channels** — submits via GitHub MCP branch/PR, external fork + PR, or 1-click pre-filled GitHub Issue / Web-Editor URLs.

---

## Evals & CI Quality Gate

- **Cross-Pillar Eval Suite:** [`evals/README.md`](evals/README.md), [`evals/validate-fixtures.mjs`](evals/validate-fixtures.mjs), and [`evals/test-routing.mjs`](evals/test-routing.mjs) validate 11 fixtures (including clean negative controls, prompt-injection resilience, fallback routing, and multi-domain launches) and deterministic routing recall@K against `skill/tree.json` / `skill/routing-map.json`.
- **Automated CI:** [`.github/workflows/ci-lint.yml`](.github/workflows/ci-lint.yml) runs `lint`, `index --check`, `npm test --prefix cli`, `validate-fixtures.mjs`, `test-routing.mjs`, Explorer `<script>` syntax verification, and `status` across Node 18, 20, and 22 on every push and PR, posting a live pass/fail summary table on same-repo pull requests.

---

## v3.0 Roadmap

- [x] **v3.0.0** — 7-Pillar Universal Atlas (`232` leaves, `30` subdomains, `43` routers), YAML frontmatter + `file_types` standard, `tree.json` + `routing-map.json` + `llms.txt`, `--pillars` CLI install, `route`/`validate`/`search`/`tree`/`index`/`lint`, 11-fixture eval & routing recall@K suite, Atlas Explorer UI, and 3-channel `"contribute"` loop.
- [ ] **v3.1** — Automated GitHub Pages deployment for `docs/index.html` and live LLM-graded behavioral eval runner over `evals/fixtures/*.md`.
- [ ] **v3.2** — Community-contributed domain packs and MCP server wrapper for 1-call `car_audit_route` / `car_audit_leaf` retrieval.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) to propose a new leaf playbook or learned edge case.