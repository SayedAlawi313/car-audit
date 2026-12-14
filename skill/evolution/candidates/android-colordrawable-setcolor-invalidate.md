# ColorDrawable setColor Invalidate
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setColor Invalidate]**: Changing color doesn't trigger layout -> Explicitly call View.invalidate() if bounds depend on color (rare) or just redraw
- **Source Context:** Generic Android ColorDrawable mutation
- **Evidence:** Color change is not reflected until the next layout pass
