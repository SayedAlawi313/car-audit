# Candidate: Supabase Realtime Subscription Limit Drop on Concurrent WebSocket Floods

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Opening unthrottled Supabase Realtime subscriptions in client components on mount exhausts PostgreSQL publication connection limits -> Manage single shared channel subscriptions at application root.
Source Context: Supabase realtime database subscription audit
Evidence: Realtime WebSocket disconnection errors under moderate concurrent user load.
