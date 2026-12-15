# Candidate: Passing Secrets via Dockerfile ARG Leaks Credentials in Image History

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Passing private registry tokens or API keys via `docker build --build-arg` embeds them in plain text inside `docker history` and image layer metadata. Use BuildKit secret mounts (`RUN --mount=type=secret,...`) instead.
Source Context: Container image build requiring private package-registry authentication
Evidence: Anyone who can pull the built image can read `--build-arg` secrets with `docker history --no-trunc`.
