# Candidate: KeyGenParameterSpec Hardware Attestation StrongBox Fallback
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Calling KeyGenParameterSpec Builder setAttestationChallenge without handling StrongBox hardware backing throws ProviderException on unsupported devices. Fall back to software attestation or check StrongBox availability first.
Source Context: Native Android KeyStore key attestation service
Evidence: ProviderException thrown when generating attested key pair on hardware lacking StrongBox keymaster implementation
