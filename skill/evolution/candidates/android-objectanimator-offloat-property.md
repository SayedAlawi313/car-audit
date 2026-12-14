# ObjectAnimator ofFloat Property
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[ofFloat Property Reflection]**: String property names use slow reflection -> Use explicitly typed Property objects for ObjectAnimator
- **Source Context:** Generic Android ObjectAnimator instantiation
- **Evidence:** Method profiling shows high CPU usage in java.lang.reflect during animation start
