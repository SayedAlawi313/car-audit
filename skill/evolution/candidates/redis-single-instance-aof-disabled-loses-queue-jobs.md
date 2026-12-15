# Candidate: Redis Used for Durable Queues Without AOF Persistence Loses Jobs

Target: playbooks/technology/software/data/caching-and-search.md
Rule: Running BullMQ, Celery, or Sidekiq on a Redis instance configured with `appendonly no` (RDB-only or no persistence) loses all queued jobs since the last snapshot on an unexpected restart. Enable `appendonly yes` with `appendfsync everysec` on queue Redis instances.
Source Context: Background job queue backed by Redis
Evidence: Container restarts between hourly RDB snapshots silently drop thousands of queued emails and webhooks.
