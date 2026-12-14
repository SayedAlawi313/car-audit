# Candidate: Windows CRLF Checkout Breaks Container Shell Entrypoints

Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Checking out `.sh` files on Windows with `core.autocrlf=true` embeds `\r` in the shebang (`#!/bin/sh\r`), causing Linux containers to fail with `no such file or directory`. Enforce `*.sh text eol=lf` in `.gitattributes`.
Source Context: Cross-platform team building Docker images from a Windows workstation or runner
Evidence: Container startup fails immediately on `exec /entrypoint.sh` when `/bin/sh\r` is not found in the Linux rootfs.
