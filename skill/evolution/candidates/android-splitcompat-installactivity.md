# Dynamic Feature Module ResourcesMissing / ClassNotFoundException Without SplitCompat.installActivity()

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Dynamic Feature Module ResourcesMissing / ClassNotFoundException Without SplitCompat.installActivity()]**: Launching an `Activity` inside a newly downloaded Play Feature Delivery dynamic module without calling `SplitCompat.installActivity(this)` in `attachBaseContext()` (and `SplitCompat.install()` in `Application`) fails to load split code and resources -> Override `attachBaseContext(base)` in dynamic-feature activities to call `SplitCompat.installActivity(this)` after `super.attachBaseContext(base)`.
- **Source Context:** Generic Android Play Feature Delivery SplitCompat runtime audit
- **Evidence:** Launching a newly downloaded dynamic feature `Activity` without `SplitCompat.installActivity(this)` fails to load split code and resources
