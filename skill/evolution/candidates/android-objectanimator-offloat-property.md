# ObjectAnimator ofFloat Property
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[ofFloat Property Reflection]**: String property names use slow reflection -> Use explicitly typed Property objects for ObjectAnimator
- **Source Context:** Generic Android ObjectAnimator instantiation
- **Evidence:** Method profiling shows high CPU usage in java.lang.reflect during animation start
