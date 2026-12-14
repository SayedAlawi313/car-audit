# PdfRenderer Single-Open-Page Constraint
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[PdfRenderer Single-Open-Page Constraint]**: Calling `PdfRenderer.openPage()` while a previously opened `PdfRenderer.Page` has not been closed (for example, during concurrent RecyclerView/LazyColumn pre-fetching) throws `IllegalStateException` -> Serialize `PdfRenderer.openPage()` access on a single-threaded dispatcher and always `close()` the current `PdfRenderer.Page` in a `use {}` or `finally` block before opening the next page.
- **Source Context:** Generic Android PdfRenderer rendering runtime audit
- **Evidence:** `IllegalStateException: Current page not closed` thrown by `PdfRenderer.openPage()` when two pages are opened concurrently.
