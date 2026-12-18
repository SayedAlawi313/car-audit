# Candidate: BOLA Object Level Authorization Bypass
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Verifying user authentication tokens without checking if the authenticated user owns the specific object id requested in URL parameters triggers Broken Object Level Authorization (BOLA/IDOR). Fix: Always cross-reference the authenticated session user ID against the resource owner ID in database queries.
Source Context: serving a REST endpoint /api/v1/documents/{documentId} to registered users.
Evidence: A logged-in user changes {documentId} from 100 to 101 in the API URL and accesses another user's private medical record.
