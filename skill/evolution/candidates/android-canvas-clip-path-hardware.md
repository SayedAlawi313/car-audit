# Canvas ClipPath Anti-Aliasing Unsupported
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Canvas ClipPath Anti-Aliasing Unsupported]**: Using Canvas.clipPath() on hardware-accelerated views results in jagged, aliased edges on older Android APIs -> Use Paint.setXfermode(PorterDuffXfermode(PorterDuff.Mode.DST_IN)) with a bitmap mask to achieve smooth rounded corners on custom views.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
