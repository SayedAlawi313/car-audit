# PorterDuff.Mode hardware unsupported
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[PorterDuff Hardware Support]**: Modes like DARKEN/LIGHTEN crash or glitch with hardware acceleration -> Fallback to software layer or use BlendModeCompat
- **Source Context:** Generic Android Canvas PorterDuff blending
- **Evidence:** View renders black square instead of properly blended alpha channel
