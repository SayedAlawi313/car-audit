# DocumentFile fromTreeUri vs Single
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[DocumentFile fromTreeUri]**: Using fromSingleUri for a tree URI fails directory operations -> Use fromTreeUri for ACTION_OPEN_DOCUMENT_TREE results
- **Source Context:** Generic Android Storage Access Framework
- **Evidence:** java.lang.UnsupportedOperationException: isDirectory not supported on single document URI
