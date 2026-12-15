# Candidate: Database Connection Cursor Resource Leak
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Iterating over database query result cursors without enclosing statements in try-with-resources or try-finally blocks leaks database connections. Wrap database cursor iterations in automatic resource management blocks.
Source Context: Enterprise database access repository
Evidence: Application backend connection pool exhausts available database sockets under sustained concurrent query loads
