# Compose PredictiveBackHandler CancellationException UI State Reset

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose PredictiveBackHandler CancellationException UI State Reset]**: Collecting `Flow<BackEventCompat>` inside `PredictiveBackHandler` without catching `CancellationException` leaves animated UI state (scale, offset, alpha) stuck mid-gesture when the user cancels a predictive back swipe, while catching `CancellationException` without rethrowing it breaks structured coroutine concurrency -> Wrap `progress.collect { ... }` in `try { ... } catch (e: CancellationException) { /* reset UI state */; throw e }`.
- **Source Context:** Generic Android Jetpack Compose PredictiveBackHandler runtime audit
- **Evidence:** Cancelling a predictive back swipe throws `CancellationException` in `progress.collect`; omitting reset leaves UI stuck mid-transition, while swallowing `CancellationException` breaks structured concurrency
