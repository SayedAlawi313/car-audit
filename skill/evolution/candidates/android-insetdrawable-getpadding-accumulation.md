# InsetDrawable getPadding Accumulation
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[getPadding Accumulation]**: Insets add to child padding -> Subtract inset values if strict total padding is required
- **Source Context:** Generic Android InsetDrawable bounds
- **Evidence:** View content is squished because InsetDrawable padding stacks with child padding
