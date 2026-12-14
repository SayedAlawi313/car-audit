# Shader setLocalMatrix scale zero
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Shader Matrix]**: Setting a matrix with 0 scale creates invalid transform -> Ensure scale > 0 to prevent rendering artifacts or black regions
- **Source Context:** Generic Android Shader Matrix
- **Evidence:** BitmapShader renders as a solid black block instead of scaling down
