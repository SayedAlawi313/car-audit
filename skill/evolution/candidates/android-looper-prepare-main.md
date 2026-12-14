# Looper prepare MainThread Crash
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Looper MainThread]**: Calling Looper.prepare() on main thread crashes -> Check Looper.myLooper() == null before preparing a new looper
- **Source Context:** Generic Android Looper initialization
- **Evidence:** java.lang.RuntimeException: Only one Looper may be created per thread
