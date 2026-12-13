# JobIntentService Processor Thread Starvation on API 33+
- **Target:** $target
- **Rule:** * **[JobIntentService Processor Thread Starvation on API 33+]**: Using JobIntentService without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android JobIntentService runtime audit
- **Evidence:** Using deprecated JobIntentService under API 33 work queue limits causes command processing timeouts and task drop.
