# Canvas drawBitmap Hardware Limits
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[drawBitmap Hardware Limits]**: Bitmaps exceeding max texture size crash rendering -> Downsample bitmap before drawing to hardware Canvas
- **Source Context:** Generic Android Canvas rendering
- **Evidence:** java.lang.IllegalArgumentException: bitmap size exceeds 32bits
