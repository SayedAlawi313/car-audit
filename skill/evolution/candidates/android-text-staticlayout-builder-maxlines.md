# StaticLayout setMaxLines truncation
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[StaticLayout maxLines]**: Truncation doesn't automatically append ellipsis -> Explicitly setEllipsize() if you need visual indicator of truncated text
- **Source Context:** Generic Android StaticLayout Builder
- **Evidence:** Text cuts off abruptly without '...' indicator when exceeding maxLines
