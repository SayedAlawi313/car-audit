# Compose LazyVerticalGrid Span
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[LazyVerticalGrid Span]**: Item span exceeding max grid columns throws exception -> Clamp item span to maxLineSpan in span closure
- **Source Context:** Generic Android Compose Grid Layout
- **Evidence:** java.lang.IllegalArgumentException: Item span is greater than total span count
