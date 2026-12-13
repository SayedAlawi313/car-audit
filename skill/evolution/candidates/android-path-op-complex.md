# Path op Complex Geometry
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Path op Failure]**: Boolean operations on highly complex paths fail on older APIs -> Simplify paths before calling op()
- **Source Context:** Generic Android Path boolean operations
- **Evidence:** Path intersection results in empty path or rendering artifacts on API 21-23
