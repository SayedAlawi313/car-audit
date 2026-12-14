# Modifier Node Cleanup
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Modifier.Node]**: Failing to cancel jobs in onDetach -> Leaves ghost coroutines running when the node is removed from the tree; always override onDetach to release resources.
- **Source Context:** Generic Android Compose lifecycle audit
- **Evidence:** ndroidx.compose.ui.Modifier.Node.onDetach() documentation mandates manual resource cleanup to prevent memory leaks.
