# Candidate: Dockerfile Layer Copy Cache Invalidation Thrashing
Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Copying full application source code before installing dependency manifests in Dockerfiles invalidates dependency layer cache on every code change. Copy dependency manifests first and run package installation before copying source code.
Source Context: Container image build pipeline
Evidence: Container build duration increases from 30 seconds to 12 minutes on minor code edits due to dependency reinstall
