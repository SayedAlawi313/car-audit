# RecyclerView endAnimations Leak
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[RecyclerView endAnimations]**: Active animations leak detached views -> Call recyclerView.getItemAnimator().endAnimations() in onDestroyView
- **Source Context:** Generic Android RecyclerView Animations
- **Evidence:** Memory leak analyzer flags detached ViewHolder instances held by DefaultItemAnimator
