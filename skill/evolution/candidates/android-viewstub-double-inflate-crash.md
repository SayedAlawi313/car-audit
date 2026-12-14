# ViewStub Double Inflate IllegalStateException
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ViewStub Double Inflate IllegalStateException]**: Calling `ViewStub.inflate()` a second time (such as in a `RecyclerView` `ViewHolder` re-bind or state-update callback) throws `IllegalStateException` because `ViewStub` removes itself from its parent on first inflation -> Cache the inflated `View` reference or check `viewStub.parent != null` before calling `inflate()`, and toggle `visibility` on the inflated view thereafter.
- **Source Context:** Generic Android ViewStub lazy-inflation audit
- **Evidence:** `IllegalStateException: ViewStub must have a non-null ViewGroup viewParent` thrown on second `ViewStub.inflate()` call.
