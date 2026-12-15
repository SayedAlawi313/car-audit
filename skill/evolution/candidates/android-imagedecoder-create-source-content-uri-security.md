# Candidate: ImageDecoder Content URI Security Exception
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Passing untrusted external content Uri to ImageDecoder createSource without verifying read permission grants throws SecurityException at decode time. Verify FLAG_GRANT_READ_URI_PERMISSION or test ContentResolver openInputStream authorization first.
Source Context: Native Android image decoder thumbnail module
Evidence: SecurityException permission denial thrown on ImageDecoder decodeBitmap when reading external media content Uri
