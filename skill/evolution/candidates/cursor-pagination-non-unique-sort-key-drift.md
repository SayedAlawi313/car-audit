# Candidate: Cursor Pagination Non-Unique Sort Key Drift
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Keyset pagination ordered only by a non-unique `created_at` timestamp skips or duplicates rows when records share the same timestamp; append a unique tie-breaker column (`id`) to both `ORDER BY` and the cursor tuple.
Source Context: Paginated REST or GraphQL list endpoint
Evidence: Batch inserts sharing millisecond timestamps cause `WHERE created_at < cursor` to drop tie-breaking rows.
