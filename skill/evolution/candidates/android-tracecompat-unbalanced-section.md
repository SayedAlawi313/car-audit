# TraceCompat beginSection Unbalanced on Exception
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[TraceCompat beginSection Unbalanced on Exception]**: Calling `TraceCompat.beginSection()` without wrapping the traced block in `try { ... } finally { TraceCompat.endSection() }` leaves Perfetto/Systrace sections unclosed when an early return or exception occurs, corrupting nested trace timings -> Always pair `TraceCompat.beginSection()` with `TraceCompat.endSection()` in a `finally` block (or use `androidx.tracing.trace {}` inline helper).
- **Source Context:** Generic Android Perfetto / TraceCompat instrumentation audit
- **Evidence:** Unbalanced `beginSection` without `endSection` skews Perfetto flamegraphs and triggers `Trace` section-nesting mismatches.
