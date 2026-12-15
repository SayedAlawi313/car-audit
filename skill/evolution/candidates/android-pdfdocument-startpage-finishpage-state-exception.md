# Candidate: PdfDocument StartPage State Lifecycle Exception
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Calling PdfDocument startPage prior to closing active page with finishPage throws IllegalStateException. Ensure startPage and finishPage invocation pairs are strictly sequential and wrapped in try-finally blocks.
Source Context: Native Android PDF document generator module
Evidence: IllegalStateException page is not finished thrown when invoking startPage while previous page is open
