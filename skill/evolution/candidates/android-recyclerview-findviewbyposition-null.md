# RecyclerView findViewByPosition null
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[findViewByPosition Null]**: Returns null for offscreen items -> Do not use findViewByPosition for data updates; update the adapter data model instead
- **Source Context:** Generic Android RecyclerView state
- **Evidence:** java.lang.NullPointerException when trying to animate an offscreen RecyclerView item
