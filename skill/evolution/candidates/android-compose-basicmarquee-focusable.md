# Compose basicMarquee WhileFocused Mode Requires Focusable Modifier

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose basicMarquee WhileFocused Mode Requires Focusable Modifier]**: Setting `Modifier.basicMarquee(animationMode = MarqueeAnimationMode.WhileFocused)` on a `Text` without `.focusable()` or `maxLines = 1` prevents the marquee animation from ever triggering -> Ensure `maxLines = 1` is set and add `.focusable()` (or use `MarqueeAnimationMode.Immediately`) when using `Modifier.basicMarquee()`.
- **Source Context:** Generic Android Jetpack Compose basicMarquee runtime audit
- **Evidence:** `Modifier.basicMarquee(animationMode = MarqueeAnimationMode.WhileFocused)` never animates without `.focusable()` and `maxLines = 1`
