# ContextCompat getColor Theme
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[getColor Theme]**: Doesn't resolve theme attributes (?attr) -> Use MaterialColors.getColor() for theme attribute resolution
- **Source Context:** Generic Android ContextCompat resource retrieval
- **Evidence:** Resources$NotFoundException when trying to resolve ?attr/colorPrimary via ContextCompat
