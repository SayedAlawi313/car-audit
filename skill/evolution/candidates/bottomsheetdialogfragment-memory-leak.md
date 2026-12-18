# Candidate: BottomSheetDialogFragment Memory Leak
Target: playbooks/technology/software/android-security-and-runtime-code.md
Rule: Creating a strong reference to the parent Activity inside a BottomSheetDialogFragment outlives the dialog's dismissal. Fix: Use equireActivity() dynamically or communicate via shared ViewModel or FragmentResultListener.
Source Context: Passing 	his (Activity) as a constructor parameter to a bottom sheet for callback invocation.
Evidence: LeakCanary flags the Activity as leaked after the bottom sheet is dismissed and the Activity is finished.
