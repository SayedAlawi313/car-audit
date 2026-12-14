# Candidate: TypeScript Numeric Enum Reverse Mapping Doubles Object.keys

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Calling `Object.keys()` or `Object.values()` on a TypeScript numeric `enum` returns both member names and reverse-mapped numeric keys, duplicating UI options and breaking schema checks. Prefer `as const` objects or explicit string enums.
Source Context: Frontend form select options or runtime validator built from a TypeScript enum
Evidence: A 3-member numeric enum produces 6 entries in `Object.keys(MyEnum)`, rendering `"0"`, `"1"`, `"2"` alongside the named options.
