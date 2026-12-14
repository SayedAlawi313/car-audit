# Candidate: Python subprocess.run With shell=True Enables Command Injection

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Passing `shell=True` to `subprocess.run()` or `Popen()` with interpolated strings allows shell metacharacters (`;`, `|`, `$()`) to execute arbitrary commands. Pass an argument list with `shell=False` (the default).
Source Context: Backend worker invoking external CLI tools or image processors
Evidence: Unsanitized filenames containing `;` or backticks execute injected shell commands when `shell=True` is enabled.
