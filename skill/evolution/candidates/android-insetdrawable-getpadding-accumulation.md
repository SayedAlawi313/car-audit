# InsetDrawable getPadding Accumulation
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getPadding Accumulation]**: Insets add to child padding -> Subtract inset values if strict total padding is required
- **Source Context:** Generic Android InsetDrawable bounds
- **Evidence:** View content is squished because InsetDrawable padding stacks with child padding
