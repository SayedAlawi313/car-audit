# RecyclerView endAnimations Leak
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[RecyclerView endAnimations]**: Active animations leak detached views -> Call recyclerView.getItemAnimator().endAnimations() in onDestroyView
- **Source Context:** Generic Android RecyclerView Animations
- **Evidence:** Memory leak analyzer flags detached ViewHolder instances held by DefaultItemAnimator
