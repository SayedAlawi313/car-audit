# Candidate: XML Parser With External Entities Enabled Vulnerable to XXE

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Parsing untrusted XML, SVG, or DOCX uploads with default XML parser settings that allow DTDs and external entities enables XXE file disclosure and SSRF. Explicitly disable DTDs and external entity resolution (`disallow-doctype-decl`).
Source Context: Backend service parsing uploaded XML or SVG files
Evidence: Uploading an SVG containing `<!ENTITY xxe SYSTEM "file:///etc/passwd">` leaks host files in the rendered output.
