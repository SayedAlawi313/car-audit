# NinePatchDrawable getPaint Dither
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getPaint Dither]**: Scaling 9-patches without dither causes banding -> Enable dither on the NinePatchDrawable's paint
- **Source Context:** Generic Android NinePatchDrawable rendering
- **Evidence:** Noticeable color banding in stretched gradient 9-patch areas
