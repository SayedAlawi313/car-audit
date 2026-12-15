# Candidate: OpenTelemetry Attaching Full Payloads as Span Attributes Causes OOM

Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Recording large HTTP request/response bodies or SQL result sets as OpenTelemetry span attributes inflates collector memory and drops spans. Cap attribute lengths, sample traces at head/tail, and keep large payloads out of spans.
Source Context: Distributed tracing instrumentation in high-throughput services
Evidence: Collector pods OOMKill under traffic spikes when oversized JSON payloads are attached to every span.
