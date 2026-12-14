# Evaluate Conformance

## Intent

Detect divergence between a system's declared intent, decisions and contracts and its actual development practices and artifacts. Apply this capability to Intent Kit itself.

## Decisions

- Evaluate relevant obligations, not merely the presence of documents or completion of a checklist.
- Select checks proportional to change scope and risk. Begin with manual review; add executable checks where useful.
- Distinguish a verified obligation, a confirmed deviation, an uncertain finding, and an obligation not evaluated.
- Separate findings from proposals and authorization. Do not silently change an obligation to make conformance pass.

## Relationships

- Intent, decisions and contracts define applicable obligations.
- Implementation includes engineering workflows and their artifacts, not only executable code.
- Synchronization identifies changed or potentially inconsistent understanding.
- Verification and evidence establish the evaluated scope, revision, method and limits.
- [Propose Changes](propose-changes.md) preserves actionable improvements.
- [Acceptance](acceptance.md) and [Authorization and Delegation](authorization-delegation.md) govern acceptance and execution.

## Initial implementation: Intent Kit

For substantive framework changes, identify applicable manifesto principles and established decisions. Evaluate the change and its evidence against those obligations. Record concise findings in the PR, with references rather than duplicated text. Explicitly report unevaluated obligations when material.

When a deviation is found, distinguish missing understanding, implementation drift, verification weakness and an obsolete or ambiguous obligation. Propose reconciliation; do not presume which side is authoritative. Preserve the original finding and any accepted exception or change with its scope and rationale.

Use the same process for a baseline review of existing framework practices. Reassess relevant obligations after significant changes or evidence of drift. No fixed schedule, universal checklist, automated gate or new schema is required.

## Verification

Review the current framework against its manifesto and decision records. Confirm that the review identifies the known decision-accumulation gap, distinguishes the accepted corrective policy from evidence of actual compliance, and reports any other confirmed or uncertain gaps. Record revision, method and limitations. Use an independent reviewer when practical; self-review alone does not establish completeness.

## Origin

The maintainer identified that consequential decisions were scattered despite [Genesis §4](../docs/genesis.md#4-decisions-and-evidence-accumulate). [PR #20](https://github.com/JasonMore/intent-kit/pull/20) introduced decision discovery and maintenance. This capability addresses the broader failure to evaluate our own practices against declared principles.

Related: [verification improvement experiment](../docs/proposals/verification-improvement-experiment.md) evaluates verifier quality; this capability evaluates system conformance. Their findings can inform one another.
