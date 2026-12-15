# Candidate: Software Localization Hardcoded Plural Form Crash
Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: Translating string resources into languages with complex plural rules (like Arabic or Polish) using single plural forms causes string formatting crashes. Use ICU plural syntax rules in translation string catalogs.
Source Context: International publication localization and translation pipeline
Evidence: Application crashes with StringFormatException when rendering Arabic localized count strings
