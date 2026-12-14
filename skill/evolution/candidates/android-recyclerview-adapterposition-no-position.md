# RecyclerView NO_POSITION
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Adapter NO_POSITION]**: Clicking item during async dataset removal returns NO_POSITION -> Check position != RecyclerView.NO_POSITION before accessing list data
- **Source Context:** Generic Android RecyclerView ViewHolder clicks
- **Evidence:** java.lang.ArrayIndexOutOfBoundsException: length=10; index=-1
