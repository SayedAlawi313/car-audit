# Candidate: ContentResolver Query CancellationSignal Exception
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Passing a pre-cancelled CancellationSignal to ContentResolver query throws OperationCanceledException at invocation time. Catch OperationCanceledException when performing async background content queries.
Source Context: Native Android content provider query manager
Evidence: OperationCanceledException thrown when querying content resolver with cancelled cancellation signal handle
