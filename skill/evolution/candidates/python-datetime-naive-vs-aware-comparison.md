# Candidate: Python Naive vs Timezone-Aware Datetime TypeError

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Comparing or subtracting a naive `datetime.utcnow()` object with a timezone-aware `datetime.now(timezone.utc)` raises `TypeError: can't compare offset-naive and offset-aware datetimes`. Use timezone-aware UTC datetimes everywhere (`datetime.now(timezone.utc)`).
Source Context: Backend API comparing token expiration timestamps
Evidence: Mixing `datetime.utcnow()` with ISO-8601 `Z` parsed timestamps crashes at runtime with `TypeError`.
