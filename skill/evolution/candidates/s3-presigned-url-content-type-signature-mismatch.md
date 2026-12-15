# Candidate: S3 Presigned PUT URL Fails With SignatureDoesNotMatch on Content-Type Mismatch

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Including `Content-Type` when generating an S3 presigned `PUT` URL requires the client upload to send the exact same `Content-Type` header or S3 rejects it with `403 SignatureDoesNotMatch`. Pass the exact signed `Content-Type` from the client or omit it from the presigned signature.
Source Context: Direct-to-S3 browser file upload flow using presigned PUT URLs
Evidence: Browser `fetch()` uploads that override or omit `Content-Type` fail with `SignatureDoesNotMatch` even before the object body is accepted.
