# Candidate: Redis Distributed Lock Split-Brain During Master Failover

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Acquiring Redis locks in single-instance mode without Redlock fencing tokens allows concurrent critical section execution during failover -> Implement Read/Write fencing tokens verified at data store layer.
Source Context: Redis distributed caching and locking audit
Evidence: Duplicate job execution during Redis sentinel master promotion.
