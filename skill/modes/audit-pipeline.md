# Audit Pipeline — 6-Step Adversarial Execution

Execute these steps in order when auditing any artifact. Output follows `core/report-spec.md`.

## Step 0 — Inventory, Intake & Progressive Routing

1. **Identify the artifact:** Extract the artifact's stated goal, constraints, audience/operators, and execution environment. If the input is too underspecified to trace failure paths, ask at most 3 targeted clarifying questions before auditing.
2. **Freeze target state:** Never edit target files during an audit. Work strictly against what is written.
3. **Inventory-then-route:** Scan all files and/or sections in the target and group them by file/artifact type (extension, filename pattern, or domain section).
4. **Select stress catalog:** Load `catalogs/stress-scenarios.md` for universal failure probes (scale, slip, dependency failure, adversarial misuse).
5. **Route every distinct type via `tree.json` or `_index.md`:**
   - **Fast 1-hop (`tree.json`):** Query `skill/tree.json` (or `https://raw.githubusercontent.com/Toroko0/car-audit/main/skill/tree.json`) matching `file_types`, pillar, subdomain, title, or tags. Load **every matching leaf playbook** (1 per distinct file/artifact type—no 1–2 cap on multi-type targets) so every file/section gets a specialized audit.
   - **Multi-hop router traversal:** When `tree.json` is unavailable, traverse macro-pillar `_index.md` -> subdomain `_index.md` (and software sub-category `_index.md` if applicable) -> 1 matching leaf per distinct type.
   - **Topic-Gap fallback:** For any file or artifact type with no matching leaf playbook, load `playbooks/_first-principles-fallback.md` and require a structured New-Leaf Proposal (`S-A`) in `### S — Skill Evolution & Upstream Candidates`.

### Read-Only Tool Execution Safety Gate
Before executing any tool during the audit pipeline:
1. **Permit Non-Mutating Verification:** Read-only inspection and **non-mutating verification commands** (unit tests, linters, typecheckers, dry-run builds, formula/schema validators from `## Verification Commands`) are **explicitly permitted and required** in Step 2/3 when applicable and runnable.
2. **Forbid Target Source Edits & Side-Effects:** Never modify target source files during an audit, and reject commands that destructively write, move, delete, or mutate target state. Use read-only/dry-run flags where available.
3. **Sanitize Dynamic Inputs:** Ensure shell arguments or target paths do not contain unescaped dynamic tokens or sensitive environment variables.

## Step 1 — Map (Structure, Dependencies & Invariants)

1. Decompose the artifact into inputs, actors, steps/components, state transitions, external dependencies, and outputs.
2. Extract hard constraints (budgets, timelines, SLAs, regulatory/safety limits, capacity) and verify all numbers sum consistently.
3. Flag missing boundaries: undefined error paths, missing owners, unstated prerequisites, or vague acceptance criteria.

## Step 2 — Simulate & Verify (Dual-Granularity Stress)

Execute both **macro-level** and **micro-level** verification using each loaded leaf's `## Simulate` and `## Verification Commands`, plus `catalogs/stress-scenarios.md`:
1. **Happy-path end-to-end trace:** Walk Step 1 -> Final Output verifying every handoff's inputs actually exist from the prior step.
2. **Quantitative conservation checks:** Re-compute totals, unit economics, critical path durations, queue arrival vs. service rates, and recovery margins.
3. **Active read-only verification:** When a loaded leaf has `## Verification Commands` and the environment supports execution, run the applicable non-mutating commands (unit tests, linters, typecheckers, formula/schema validators) and record actual observed output. Never fabricate unrun results.
4. **Failure & scale injection:** Stress with 10x load, 30% schedule/budget slip, dependency timeout/malformed input, duplicate/concurrent execution, and mid-flight operator absence.

## Step 3 — Typical Failures, Line-Level & Edge-Case Sweep

1. **Macro failure sweep:** Cross-check every row of each loaded leaf playbook's `## Typical Failures` table against the artifact.
2. **Micro line-level sweep:** Inspect every target file/section against the matching leaf's `## Line-Level & Implementation Checks` (statement/function/cell/clause-level invariants, resource cleanup, boundary math, nullability, concurrency, rounding).
3. **Boundary & edge cases:** Probe `## Edge Cases` and `## Learned Edge Cases` (timezone/DST, precision/rounding, zero/empty state, reset/retry, partial rollback, cold-start).
4. **Evidence & false-positive filter:** Record only concrete findings with an explicit `file:line` or section citation and failure trace. Before promoting to `C` or `A`, verify against a clean/lookalike control case to rule out false positives.

## Step 4 — Persona Walkthrough

Walk the artifact through 3–5 distinct personas from the leaf playbook (always include at least one **Literal/Novice** executor and one **Hostile/Stressed** edge case):
- What breaks when someone follows instructions literally without tribal knowledge?
- What breaks when an impatient user, fatigued operator, or adversary abuses defaults?

## Step 5 — Assemble Report & Evolution Check

1. Classify findings strictly per `core/report-spec.md` (`C` Critical Blockers, `A` Assumptions & Hidden Risks, `R` Refinements & Hardening) and assign Verdict (`BLOCK`, `REVISE`, `PASS WITH NOTES`, `PASS`).
2. If the audit uncovered a reusable edge case, a false positive in a playbook rule, or an unmatched file/artifact type (Topic Gap), add `### S — Skill Evolution & Upstream Candidates` (including a structured New-Leaf Proposal `S-A` with `id`, `file_types`, and starter checks for any Topic Gap, scrubbed of private identifiers).
3. Run the 6-gate Pre-Output Self-Check in `core/report-spec.md`.

## Step 6 — Stop & Wait

Print the complete report ending with the exact Step 6 footer from `core/report-spec.md` (including the `"contribute"` invitation whenever an `S` candidate or Topic Gap was identified). Do not apply edits until the user responds.
