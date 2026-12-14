# Candidate: DNS CNAME Coexistence at Apex Domain Resolution Drop

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: When configuring apex domain DNS records, placing a CNAME record at the root zone suppresses associated MX and TXT records per RFC 1034; use ALIAS, ANAME, or IP A/AAAA records at the zone apex.
Source Context: Enterprise cloud DNS zone configuration and email delivery setup
Evidence: Apex domain email delivery failed after CNAME record was added to zone root, suppressing MX records.
