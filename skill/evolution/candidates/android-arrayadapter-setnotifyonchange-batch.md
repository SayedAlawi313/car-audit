# ArrayAdapter setNotifyOnChange Batching
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setNotifyOnChange Batching]**: Adding multiple items triggers multiple layouts -> Set to false, add all, then notifyDataSetChanged()
- **Source Context:** Generic Android ArrayAdapter performance
- **Evidence:** List scrolling stutters when adding 100 items individually in a loop
