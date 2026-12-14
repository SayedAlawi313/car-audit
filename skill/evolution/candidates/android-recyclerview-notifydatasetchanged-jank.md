# RecyclerView notifyDataSetChanged Jank
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[notifyDataSetChanged Jank]**: Full invalidation breaks item animations and causes jank -> Use DiffUtil for granular updates
- **Source Context:** Generic Android RecyclerView updates
- **Evidence:** Skipped 60 frames!  The application may be doing too much work on its main thread.
