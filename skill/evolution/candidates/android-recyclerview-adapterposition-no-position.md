# RecyclerView NO_POSITION
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Adapter NO_POSITION]**: Clicking item during async dataset removal returns NO_POSITION -> Check position != RecyclerView.NO_POSITION before accessing list data
- **Source Context:** Generic Android RecyclerView ViewHolder clicks
- **Evidence:** java.lang.ArrayIndexOutOfBoundsException: length=10; index=-1
