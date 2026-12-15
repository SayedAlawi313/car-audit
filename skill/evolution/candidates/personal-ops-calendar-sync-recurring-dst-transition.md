# Candidate: Calendar Sync Recurring DST Transition
Target: skill/playbooks/health-and-lifestyle/personal-ops/time-blocking-and-calendar-audits.md
Rule: Store recurring calendar events with explicit IANA timezone identifiers instead of fixed UTC offsets across Daylight Saving Time transitions.
Source Context: Personal task and calendar sync engine
Evidence: Recurring daily events shift by 1 hour following DST spring/fall transitions when stored with fixed offset strings.
