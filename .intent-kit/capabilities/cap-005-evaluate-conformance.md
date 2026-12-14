# cap-005 — Evaluate Conformance

## Intent

Detect divergence between a system's declared intent, decisions and contracts and its actual development practices and artifacts. Apply this capability to Intent Kit itself.

## Decision

[dec-039 — Evaluate conformance](../decisions/dec-039-evaluate-conformance.md).

## Relationships

- Intent, decisions and contracts define applicable obligations.
- Implementation includes engineering workflows and their artifacts, not only executable code.
- Synchronization identifies changed or potentially inconsistent understanding.
- Verification and evidence establish the evaluated scope, revision, method and limits.
- [Propose Changes](cap-004-propose-changes.md) preserves actionable improvements.
- [Acceptance](cap-002-acceptance.md) and [Authorization and Delegation](cap-003-authorization-delegation.md) govern acceptance and execution.

## Initial implementation: Intent Kit

For substantive framework changes, identify applicable manifesto principles and established decisions. Evaluate the change and its evidence against those obligations. Record concise findings in the PR, with references rather than duplicated text. Explicitly report unevaluated obligations when material.

When a deviation is found, distinguish missing understanding, implementation drift, verification weakness and an obsolete or ambiguous obligation. Propose reconciliation; do not presume which side is authoritative. Preserve the original finding and any accepted exception or change with its scope and rationale.

Use the same process for a baseline review of existing framework practices. Reassess relevant obligations after significant changes or evidence of drift. No fixed schedule, universal checklist, automated gate or new schema is required.

## Verification

[ver-002 — Evaluate conformance](../verification/ver-002-evaluate-conformance.md).

## Origin

The maintainer identified that consequential decisions were scattered despite [Genesis §4](../../docs/genesis.md#4-decisions-and-evidence-accumulate). [PR #20](https://github.com/JasonMore/intent-kit/pull/20) introduced decision discovery and maintenance. This capability addresses the broader failure to evaluate our own practices against declared principles.

Related: [verification improvement experiment](../../docs/proposals/verification-improvement-experiment.md) evaluates verifier quality; this capability evaluates system conformance. Their findings can inform one another.
