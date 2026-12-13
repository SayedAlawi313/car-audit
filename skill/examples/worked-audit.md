# Worked Example Audit

A complete, compact calibration example on a small invented subject. It shows the hidden working notes and the final C.A.R. report delivered to the user. Use it to calibrate **depth, concreteness, non-duplication, and tone**—never copy its phrasing mechanically.

---

## The Subject (Invented)

> **30-Day Certification Study Plan.** Goal: pass the certification exam (pass mark 70%) in 30 days.
> Schedule: Monday to Friday, 2 hours per day.
> Week 1: read chapters 1 to 5 and rewrite full color-coded summary notes for every chapter.
> Week 2: read chapters 6 to 10 and rewrite full color-coded summary notes for every chapter.
> Week 3: do the practice problems for all chapters.
> Week 4: take mock exams.
> Exam: day 30.

---

## Working Notes (Hidden — NOT Shown to User)

### Phase 1: Map & Static Scans
- **Components:** `S1` Schedule (`Mon–Fri, 2 h/day`), `S2` W1 (read ch 1–5 + full color-coded notes), `S3` W2 (read ch 6–10 + full color-coded notes), `S4` W3 (practice problems, all 10 ch), `S5` W4 (mock exams), `S6` Day 30 exam.
- **Goal-to-mechanism:** "Pass at 70%" is tested only in `S4`/`S5`. Zero retrieval or measurement in `S2`/`S3`.
- **Numbers (computed):** 4 weeks × 5 days × 2 h = 40 h total. `S2`+`S3` allocate 20 h across 10 chapters = 2 h per chapter to *both* read and rewrite full color-coded notes. Calendar check: 4 Mon–Fri weeks = 20 study days ending on Day 28 (if Day 1 is Monday). Days 29–30 and all 4 weekends are unplanned.
- **Orphans / gaps:** No exam blueprint or topic weights referenced; mock exam source and duration unstated.
- **Assumptions:** Day 1 is Monday; textbook maps 1:1 to exam blueprint; learner finishes reading + full rewritten notes in 2 h/chapter; zero missed days.

### Phase 2: Walkthrough Trace (Excerpt)
| Location | State before | Action | State after | Observation |
|---|---|---|---|---|
| `S2` Mon | Zero baseline | Read ch 1 + rewrite full color-coded notes | 2 h exhausted mid-rewrite | Time sink; passive transcription, zero retrieval |
| `S3` Wed | Ch 1–5 untouched for 10 days | Read ch 7 + notes | Ch 1–5 decaying | 2-week spacing gap before first recall |
| `S4` Tue | Ch 3 read 14 days ago | Ch 3 practice problems | First feedback on ch 3 | Weaknesses surface on Day 15 of 28 |
| `S5` Mon | Practice done | Mock 1 scores 45% | ? | Dead end: no remediation rule after failing mock |
| Interruption (`S3` Thu–Fri) | 2 days missed | Resume Monday (`S4`) | Ch 9–10 unread | Zero slack; exam covers unread chapters |
| Persona: 40% prior knowledge | Already knows 4 chapters | Follow `S2`–`S3` | 8 h spent re-reading/transcribing known content | Waste; no diagnostic to skip known material |

### Foundational Blocker Check
No strict foundational blocker (the plan is executable if pace and prior knowledge are high), so lead with the highest-impact Change as `C1`.

---

## Final Report (Shown to User)

## CAR Audit Report — 30-Day Certification Study Plan

- **Verdict:** `REVISE`
- **Scope & Playbooks:** 30-day study plan (`S1`–`S6`, 6 elements); routed via `playbooks/knowledge-and-communication/` (learning/study plan) + `catalogs/stress-scenarios.md`.
- **Top Risk:** Splitting passive reading across Weeks 1–2 (`S2`–`S3`) and deferring all practice problems to Week 3 (`S4`) delays first feedback until Day 15 while consuming 40–50% of study blocks on passive note transcription.

**System Map / Quantitative Ledger:**
- Planned capacity: 4 weeks × 5 weekdays × 2 h = `40 h` across 20 study days (Days 29–30 and 4 weekends unplanned).
- `S2`–`S3`: 20 h / 10 chapters = `2 h/chapter` for both reading and full color-coded note rewrites (zero recall buffer).

### C — Critical Blockers
- **`C1` [Schedule & Retrieval Loop]** — *Location:* `S2`–`S4` (Weeks 1–3) | *Trigger:* First-time learner follows Weeks 1–2 reading + note rewrites before any Week 3 practice
  - *Failure Path:* All 10 chapters are read passively before any problem is attempted; Chapter 3 is not tested until Day 15 (14-day retention gap), hiding weak topics until half the month is gone.
  - *Fix:* Replace the Week 1–3 phase split with daily interleaved blocks across Days 1–20: `Read 1 chapter (60 min) -> closed-book chapter problems (40 min) -> prior-day recall without notes (20 min)`, reserving Days 16–20 for weak-chapter drills. | *Verify:* Every chapter is tested same-day and recalled next-day (`Confidence Level: INFERRED`).
- **`C2` [30-Day Calendar Slack]** — *Location:* `S1` ("Monday to Friday, 2 hours per day") | *Trigger:* Any 2-day weekday interruption in Weeks 1–3
  - *Failure Path:* 4 Mon–Fri weeks equal 20 study days ending Day 28; with zero catch-up slack, missing 2 days leaves Chapters 9–10 unread when Week 3 begins and leaves Days 29–30 unstructured.
  - *Fix:* Map all 30 calendar days: 20 core weekday sessions + 4 optional 1-hour Saturday catch-up blocks (skipped if on track) + Days 29–30 fixed as light error-log/flashcard review only. | *Verify:* Calendar accounts for Days 1–30 with >= 4 h catch-up margin (`Confidence Level: INFERRED`).

### A — Assumptions & Hidden Risks
- **`A1` [Uniform Chapter Effort & Blueprint Fit]** — *Location:* `S2`–`S3` | *Implicit Assumption:* Learner has 0% prior knowledge and textbook chapters map 1:1 to exam weights
  - *Stress Outcome:* A learner with 40% prior knowledge wastes 8+ hours transcribing known chapters while high-weight weak chapters get the same 2-hour cap as low-weight ones.
  - *Mitigation:* Run a 90-min Day-1 diagnostic against the official exam blueprint; tag chapters `Weak / Medium / Strong`, allocate 2 sessions to `Weak` high-weight chapters, and use practice-only checks on `Strong` chapters (`Confidence Level: INFERRED`).
- **`A2` [Post-Mock Dead End]** — *Location:* `S5` (Week 4: "take mock exams") | *Implicit Assumption:* Taking mocks alone raises scores without a remediation rule
  - *Stress Outcome:* Scoring 45% on Mock 1 triggers no targeted review, causing repeated misses across subsequent mocks.
  - *Mitigation:* After each mock, log missed concepts to a 1-page error log, drill only those concepts for the next 2-hour block, and pass 10 fresh problems before the next mock (`Confidence Level: INFERRED`).

### R — Refinements & Hardening
- **`R1` [Study Plan]** — *Location:* `S2`–`S3` ("rewrite full color-coded summary notes for every chapter") | *Improvement:* Drop full color-coded note rewrites (consuming ~40–50% of each 2 h block on passive transcription) and preserve the quick-reference benefit via `A2`'s 1-page missed-concept error log (`Confidence Level: INFERRED`).

Tell me which IDs to apply (e.g., C1, A2, R1) — or reply "apply all" / "apply blockers".

---

## Calibration Notes (Why This Example Works)

- **v3.0 Schema Alignment:** Uses `Verdict`, `Scope & Playbooks`, `Top Risk`, `System Map / Quantitative Ledger`, `### C`, `### A`, `### R`, `Confidence Level`, and the exact Step 6 footer.
- **No double-counting:** Replacing the Week 1–3 phase split lives in `C1`; `R1` removes a separate low-ROI activity (full note rewrites) while honoring Chesterton's fence via `A2`'s 1-page error log.
- **Computed arithmetic:** The 20-day vs. 30-day gap and 2 h/chapter load were calculated, not guessed.
- **Clean stop:** Ends at the Step 6 footer without applying edits.
