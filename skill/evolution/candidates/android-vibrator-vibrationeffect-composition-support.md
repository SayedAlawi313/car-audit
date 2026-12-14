# Vibrator Primitive Composition Support Check
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Vibrator Primitive Composition Support Check]**: Invoking VibrationEffect.startComposition() with haptic primitives on unsupported hardware -> Query Vibrator.areAllPrimitivesSupported() before composing primitive vibration effects to prevent IllegalArgumentException on devices lacking advanced haptic actuators.
- **Source Context:** Generic Android Vibrator and haptics API audit
- **Evidence:** Calling VibrationEffect.startComposition().addPrimitive(...) on devices without hardware primitive support throws IllegalArgumentException or fails silently.
