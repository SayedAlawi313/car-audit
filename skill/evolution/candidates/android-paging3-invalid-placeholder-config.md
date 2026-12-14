# Paging3 Placeholder Config Layout Jump
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Paging3 Placeholder Layout Jump]**: Enabling Paging3 placeholders without configuring fixed item heights in adapter views causes severe vertical scroll jumping and jerky list rendering. -> Provide valid PagedList.Config with fixed page size and item height estimates when enabling placeholders.
- **Source Context:** Paging3 placeholders configuration
- **Evidence:** Runtime exception and validation trace for android-paging3-invalid-placeholder-config
