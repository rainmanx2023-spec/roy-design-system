# Deferred components (post-offer full library)

Modal was drafted during week 1, then cut from the week-1 evidence scope when the plan
converged to a 12-hour evidence-minimum build (2026-12-09): Button, Input, Select, Card,
Badge, Tabs + token architecture + Storybook + a11y CI.

This code is kept for the post-offer full-library phase. It is outside src/ on purpose:
not built, not tested in CI, not part of the week-1 evidence claim, and not counted
against the 12-hour budget. When the full library resumes, move it back under
src/components/, re-run its tests, and re-verify focus-trap behavior in a real browser
(jsdom tests alone do not prove browser focus behavior).
