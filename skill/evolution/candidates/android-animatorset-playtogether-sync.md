# AnimatorSet playTogether Sync
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[playTogether Sync]**: Animations may desync under load -> Use PropertyValuesHolder on a single ObjectAnimator for perfect sync
- **Source Context:** Generic Android AnimatorSet scheduling
- **Evidence:** Visual tearing as parallel ObjectAnimators drop different numbers of frames
