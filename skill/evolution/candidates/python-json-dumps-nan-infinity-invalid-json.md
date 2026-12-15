# Candidate: Python json.dumps() Emits Non-Standard NaN and Infinity

Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Python `json.dumps()` defaults to `allow_nan=True`, emitting `NaN` and `Infinity` which are invalid in RFC 8259 JSON and rejected by PostgreSQL `jsonb`. Pass `allow_nan=False` and normalize non-finite floats before serialization.
Source Context: ETL pipeline exporting numeric metrics to JSON APIs or PostgreSQL jsonb
Evidence: Strict JSON parsers and `jsonb` columns raise parse errors when ingesting `NaN` or `Infinity` literals produced by default `json.dumps()`.
