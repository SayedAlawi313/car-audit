# EXIF orientation sideways render trap
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[EXIF orientation sideways render trap]**: - **EXIF orientation sideways render trap**: Decoding camera/gallery photos directly via `BitmapFactory.decodeFile()` ignores `ExifInterface.TAG_ORIENTATION` and renders portrait photos sideways on Samsung/OEM devices; read `TAG_ORIENTATION` to rotate or use Coil/Glide.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
