# JobService jobFinished needsReschedule
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[jobFinished needsReschedule]**: Passing true triggers immediate backoff loop -> Pass false unless network failure strictly requires a retry
- **Source Context:** Generic Android JobService Completion
- **Evidence:** Job executes hundreds of times in a row draining battery due to needsReschedule=true
