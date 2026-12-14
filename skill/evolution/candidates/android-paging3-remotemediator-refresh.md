# Paging3 RemoteMediator Infinite Refresh Loop
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Paging3 RemoteMediator Infinite Refresh]**: Returning MediatorResult.Success(endOfPaginationReached = false) incorrectly on empty remote responses causes Paging3 to trigger endless refresh loops. -> Return endOfPaginationReached = true when remote query yields zero results.
- **Source Context:** Paging3 RemoteMediator pagination
- **Evidence:** Runtime exception and validation trace for android-paging3-remotemediator-refresh
