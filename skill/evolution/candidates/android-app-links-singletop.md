# App Links Launch Mode
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Deep Links]**: Activities handling App Links without singleTop -> Successive intent clicks spawn duplicate activity stacks; configure ndroid:launchMode="singleTop" in the manifest.
- **Source Context:** Generic Android App Links intent routing audit
- **Evidence:** Avoids back-stack pollution and state corruption when resolving standard App Links multiple times.
