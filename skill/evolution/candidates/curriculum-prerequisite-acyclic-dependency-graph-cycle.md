# Candidate: Curriculum Prerequisite Acyclic Dependency Graph Cycle

Target: playbooks/knowledge-and-communication/education-and-academia/course-syllabi-and-curricula.md
Rule: When modeling multi-course degree requirement trees, omitting cycle detection on course prerequisite chains creates circular dependency deadlocks preventing student graduation registration; enforce directed acyclic graph validation on all curriculum prerequisite maps.
Source Context: Academic university curriculum planning and course registration engine
Evidence: Student registration system blocked enrollment due to circular prerequisite loop between two upper-level elective courses.
