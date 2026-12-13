# AGP 8+ Non-Transitive R Classes Resource Resolution

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AGP 8+ Non-Transitive R Classes Resource Resolution]**: With `android.nonTransitiveRClass=true` (default in AGP 8.0+), each module's `R` class only contains its own resources, so referencing a dependency module's resource via the local `R` class fails to compile -> Import the owning module's `R` class (e.g., `import com.example.lib.R as LibR`) or use fully qualified `R` references.
- **Source Context:** Generic Android Gradle Plugin non-transitive R class build audit
- **Evidence:** Referencing a dependency module's resource via the local `R` class fails to compile when `android.nonTransitiveRClass=true`
