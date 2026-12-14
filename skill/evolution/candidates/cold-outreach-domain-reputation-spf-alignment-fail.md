# Candidate: Cold Outreach Domain Reputation SPF Alignment Fail

Target: playbooks/business-and-finance/growth-and-sales/outbound-and-cold-outreach.md
Rule: When configuring email outreach domains, sending cold email sequences via third-party email tools without matching SPF envelope sender domains causes DMARC alignment failures; configure custom Return-Path DNS records for outreach domains.
Source Context: Cold outreach email deliverability and domain reputation setup
Evidence: Cold outreach emails landed in recipient spam folders due to DMARC SPF alignment failure between sender header and Return-Path envelope.
