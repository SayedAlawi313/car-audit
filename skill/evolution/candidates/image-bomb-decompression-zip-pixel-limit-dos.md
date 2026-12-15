# Candidate: Image Decompression Bomb Exhausts Server RAM
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Decoding user-uploaded PNG or JPEG images without checking header dimensions first allows small compressed pixel-bombs to allocate gigabytes of RAM; enforce `limitInputPixels` before decoding.
Source Context: Image upload and resizing pipeline
Evidence: A 50 KB compressed PNG with 65000x65000 dimensions expands to over 16 GB of uncompressed RGBA pixels.
