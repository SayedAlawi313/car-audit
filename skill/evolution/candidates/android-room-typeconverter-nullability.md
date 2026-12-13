# Room @TypeConverter Nullability Mismatch on Nullable SQLite Columns

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Room @TypeConverter Nullability Mismatch on Nullable SQLite Columns]**: Defining `@TypeConverter` methods with non-nullable parameters (e.g., `Long` instead of `Long?`) for columns that can store SQLite `NULL` causes Room compile-time resolution failures or `NullPointerException` at runtime -> Always accept and return nullable types (`T?`) in `@TypeConverter` functions when the entity field or SQLite column can be `NULL`.
- **Source Context:** Generic Android Room @TypeConverter nullability audit
- **Evidence:** Non-nullable `@TypeConverter` parameters on nullable SQLite columns cause compile-time resolution errors or runtime `NullPointerException`
