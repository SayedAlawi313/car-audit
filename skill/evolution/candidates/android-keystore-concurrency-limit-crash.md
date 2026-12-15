# Candidate: Android Keystore Concurrency Limit Crash
Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Initializing many hardware Keystore Ciphers concurrently crashes the Keystore daemon. Fix: Add a concurrency lock (Semaphore) or retry-with-backoff around Keystore Cipher.init().
Source Context: bulk encrypting data chunks on background threads
Evidence: Verified via Keystore2 limitations. Heavy concurrent hardware cryptography operations throw ndroid.security.KeyStoreException: Too many operations (Error -28) or InvalidKeyException.
