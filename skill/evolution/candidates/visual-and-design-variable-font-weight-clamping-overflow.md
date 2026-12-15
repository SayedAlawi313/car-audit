# Candidate: Variable Font Weight Clamping Overflow
Target: playbooks/creative-and-media/visual-and-design/typography-and-typesetting.md
Rule: Clamp font-weight property values to defined variable font axis ranges to prevent browser rendering fallback anomalies.
Source Context: Web design system design token renderer
Evidence: Out-of-bounds weight tokens trigger browser fallback to default system fonts instead of maximum variable weight.
