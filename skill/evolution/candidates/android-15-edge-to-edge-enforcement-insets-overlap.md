# Candidate: Android 15 Automatic Edge-to-Edge System Bars UI Occlusion

Target: skill/playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Targeting API level 35 automatically enforces edge-to-edge layout mode, occluding top action bars and bottom navigation controls if explicit window insets are omitted. Consume WindowInsetsCompat.Type.systemBars() or safeDrawingPadding() across layout boundaries.
Source Context: Native Android application targeting API 35 with custom toolbar layouts
Evidence: Layout inspection on Android 15 device displaying app bar obscured by status bar and bottom action buttons buried beneath gesture navigation bar when window insets padding is missing.
