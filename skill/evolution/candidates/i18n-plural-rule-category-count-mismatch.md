# Candidate: I18n Plural Rule Category Count Mismatch

Target: playbooks/creative-and-media/publishing/localization-and-translation-pipelines.md
Rule: When localizing strings with numeric placeholders into languages with non-binary plural categories, hardcoding two-form conditionals causes broken grammatically incorrect UI strings; use ICU message format string templates.
Source Context: Internationalization and localization string translation pipeline
Evidence: Translation string interpolation rendered invalid grammatical forms in Polish locale due to missing CLDR plural categories.
