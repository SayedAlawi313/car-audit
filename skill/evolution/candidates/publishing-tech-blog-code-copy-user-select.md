# Candidate: Technical Blog Code Copy Button Line Number Capture
Target: playbooks/creative-and-media/publishing/technical-blogs-and-devrel.md
Rule: Implementing code block copy buttons without excluding line number CSS elements includes line numbers in copied text. Exclude line number elements from DOM copy ranges using user-select none CSS.
Source Context: Technical documentation and developer relations blog
Evidence: Developers pasting code snippets from technical blog receive syntax errors due to copied line numbers
