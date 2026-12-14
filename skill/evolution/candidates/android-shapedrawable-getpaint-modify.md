# ShapeDrawable getPaint Modification
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[getPaint Modification]**: Modifying paint without invalidation doesn't render -> Call invalidateSelf() after modifying paint
- **Source Context:** Generic Android ShapeDrawable paint
- **Evidence:** Shape color doesn't change on screen after calling getPaint().setColor()
