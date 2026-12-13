# Room @Fts4 Primary Key Must Be INTEGER Named rowid

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Room @Fts4 Primary Key Must Be INTEGER Named rowid]**: Declaring a `@Fts4` Room entity with a non-`rowid` primary key or non-`INTEGER` primary key type fails Room's compile-time schema verification -> Omit `@PrimaryKey` on `@Fts4` entities or name it `@PrimaryKey @ColumnInfo(name = "rowid") val id: Long`, and query via `WHERE table MATCH :query`.
- **Source Context:** Generic Android Room @Fts4 schema audit
- **Evidence:** `@Fts4` Room entities with non-`rowid` or non-`INTEGER` primary keys fail Room compile-time schema verification
