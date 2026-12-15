# Candidate: Unhandled Promise Rejection Crashes Node.js 15+ Process

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Firing an async background task without attaching `.catch()` or `try/catch` in Node.js 15+ triggers `unhandledRejection` and immediately terminates the entire server process. Always await or attach an explicit error handler to detached promises.
Source Context: Node.js backend firing fire-and-forget webhook or audit-log tasks
Evidence: A single transient network error in an un-awaited promise crashes the whole HTTP worker process.
