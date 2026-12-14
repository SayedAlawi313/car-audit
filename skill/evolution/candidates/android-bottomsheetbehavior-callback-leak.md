# BottomSheetBehavior Callback Leak on DestroyView
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[BottomSheetBehavior Callback Leak on DestroyView]**: Calling `BottomSheetBehavior.addBottomSheetCallback()` in a `Fragment` without calling `removeBottomSheetCallback()` in `onDestroyView()` retains destroyed view bindings when the `CoordinatorLayout` outlives the fragment view -> Store the `BottomSheetCallback` reference and call `behavior.removeBottomSheetCallback(callback)` in `onDestroyView()`.
- **Source Context:** Generic Android Material BottomSheetBehavior lifecycle audit
- **Evidence:** Retained `BottomSheetCallback` invokes `onStateChanged()`/`onSlide()` on a detached `Fragment` with null `binding`.
