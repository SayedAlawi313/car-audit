# JobService.onStartJob() Returning true Without Calling jobFinished()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Ensure every async execution path (including error and cancellation branches) calls `jobFinished(params, wantsReschedule)` when `JobService.onStartJob()` returns `true`.
- **Source Context:** Android `JobService` (API 21+).
- **Evidence:** Returning `true` from `onStartJob()` without calling `jobFinished()` holds the `JobScheduler` wake lock until the OS forcibly times out the job, draining battery and delaying subsequent jobs.
