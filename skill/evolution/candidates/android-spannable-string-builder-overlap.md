# Spannable overlapping spans
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Spannable Overlap]**: Default flags expand spans when text is inserted -> Use SPAN_EXCLUSIVE_EXCLUSIVE to prevent spans from leaking to new text
- **Source Context:** Generic Android SpannableStringBuilder
- **Evidence:** Bold formatting extends to newly typed text unexpectedly
