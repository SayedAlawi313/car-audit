# Candidate: Unhandled 500 Error Leaks Stack Trace in Production
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Returning raw exception messages or stack traces in `500` JSON responses leaks internal file paths, SQL queries, and dependency versions; return a generic error with a `request_id` and log the stack trace server-side.
Source Context: Global API error-handling middleware
Evidence: Default framework error handlers in development mode expose sensitive internals if `NODE_ENV` is unset.
