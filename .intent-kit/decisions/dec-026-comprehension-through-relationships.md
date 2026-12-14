# dec-026 — Comprehension through relationships

Decision date: 2026-12-14. Status: maintainer direction; repository record merged in PR #24.

Accumulated understanding should let humans and agents quickly correlate capabilities, decisions, dependencies and downstream effects without exhaustive code inspection. Code remains accessible for targeted investigation. Treat human and agent views as projections of the underlying understanding rather than requiring a particular storage format or UI.

Rationale: current comprehension often requires tracing implementation across boundaries. Composable understanding should make investigation selective while exposing uncertainty and stale or missing relationships.

Evaluation: ask a fresh agent or human to explain how capabilities fit together and assess a change's impact; compare accuracy, evidence, effort and necessary code inspection. No performance claim, visualization tool or schema is established.

Refines F01, F05 and F17. Related: [manifesto](../../docs/manifesto.md), [PR #14](https://github.com/JasonMore/intent-kit/pull/14), [PR #17](https://github.com/JasonMore/intent-kit/pull/17).

Provenance: maintainer instructions in the Intent Kit design conversation on 2026-12-14, summarized by the agent. Original chat is not independently accessible from the repository. This is not evidence of implementation or verification.
