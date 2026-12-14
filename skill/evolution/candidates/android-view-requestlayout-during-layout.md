# View requestLayout during layout
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[requestLayout timing]**: Calling requestLayout inside onLayout is ignored or warns -> Use post(Runnable) if layout change is required during pass
- **Source Context:** Generic Android Custom View Layout
- **Evidence:** requestLayout() improperly called by com.example.MyView during layout: running second layout pass
