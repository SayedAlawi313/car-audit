# Candidate: IAM Temporary STS Credential Cache Race Condition

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: When caching temporary security credentials in multi-threaded microservices, renewing tokens exactly at expiration time allows concurrent requests to fetch expired cached tokens during the renewal window; proactively refresh credentials 5 minutes prior to expiration.
Source Context: Cloud microservice identity and access management token provider manager
Evidence: API requests threw HTTP 403 access denied errors during token refresh window due to concurrent access to expiring token cache.
