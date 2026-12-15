# Candidate: JWT Verification Without Explicit Algorithms Allowlist

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Calling `jwt.verify()` without an explicit `algorithms` allowlist permits `alg: none` or `HS256` key-confusion attacks where an RSA public key is used as an HMAC secret. Always pin `algorithms` to the expected asymmetric or symmetric algorithm.
Source Context: API authentication middleware verifying bearer JWTs
Evidence: Omitting the `algorithms` option in JWT verification libraries allows forged tokens signed with the public key under HS256 to pass signature validation.
