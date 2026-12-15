# Candidate: Redact Authorization Headers and Secrets From Production Logs

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md

Rule: Scrub `Authorization`, `Cookie`, and API-key headers plus sensitive environment variables before serializing HTTP request dumps or error stack traces to logs, because unredacted telemetry persists bearer tokens in third-party log aggregators.

Source Context: technology software security secrets-iam-and-supply-chain

Evidence: Observed in production incident reviews where exception handlers serialized full outbound request headers containing live bearer tokens into centralized logs.
