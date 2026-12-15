# Candidate: React Native Bridge Serialization Deadlock on High-Frequency Sensors

Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Passing high-frequency accelerometer sensor data across the React Native bridge on every event overwhelms the serial queue -> Batch sensor updates using requestAnimationFrame or native throttlers.
Source Context: React Native cross-platform mobile bridge performance audit
Evidence: UI stutter and bridge message queue congestion during rapid device motion.
