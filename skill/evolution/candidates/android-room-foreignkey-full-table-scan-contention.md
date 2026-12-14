# Room `ForeignKey` full-table scan contention
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Room `ForeignKey` full-table scan contention]**: - **Room `ForeignKey` full-table scan contention**: Defining a `@ForeignKey` on a child Room `@Entity` without `@Index` on the referencing column forces SQLite full-table scans and DB lock contention on parent updates/deletes; always add `indices = [Index(value = ["parent_id"])]`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
