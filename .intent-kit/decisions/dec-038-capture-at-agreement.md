# dec-038 — Capture at agreement

Status: established operational policy, accepted and merged in PR #26 on 2026-12-14; behavioral verification pending.

When a human establishes a consequential decision in a conversation, persist an independently addressable record in the same interaction, before implementing the choice or moving to unrelated work. Do not wait for an implementation PR. A decision-only PR is sufficient. If persistence is unavailable or the human requests no repository changes, identify the uncaptured decision and blocker explicitly; do not claim persistence.

Keep proposal, decision, record persistence, acceptance of repository changes, and execution authorization distinct. Do not record an agent suggestion as accepted merely because it was discussed. Group related decisions in one PR where useful, but keep independently evolving choices in separate records.

Rationale: [dec-028](dec-028-decision-records-as-primitives.md) already requires contemporaneous capture. The naming discussion ended in agreement but the record was created only during migration, combined with layout. The gap is in execution, not a missing primitive. This refines the operational trigger rather than introducing a new primitive or mandatory automation.

Origin: maintainer feedback after [PR #25](https://github.com/JasonMore/intent-kit/pull/25), 2026-12-14. Verification: [ver-001](../verification/ver-001-decision-capture.md). Broader conformance review remains [PR #22](https://github.com/JasonMore/intent-kit/pull/22).
