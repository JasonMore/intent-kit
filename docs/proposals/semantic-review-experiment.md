# Proposal: Semantic review and synchronization experiment

Status: experiment plan. See the [manual experiment record](../semantic-review-experiment.md) for the execution and its limits.

## Intent

Learn whether agents can detect semantic drift and overlapping intent changes using existing PR history and system descriptions before introducing specialized tooling.

## Motivation

PR #1 and the framework PRs evolved related capabilities independently. This creates a practical opportunity to investigate cross-PR relationships and changes to shared agent instructions. Earlier design discussions identified semantic diffs, reconciliation and evidence applicability as open problems.

## Proposed experiment

- Compare two relevant PRs against their common baseline. Identify changed intent, decisions, contracts, affected capabilities, and verification scope.
- Identify possible semantic conflicts even when textual changes do not conflict. Distinguish known conflicts from uncertain relationships.
- Examine whether a previous verification or acceptance result remains applicable after a change. Do not transfer revision-specific merge authorization.
- Propose reconciliation of intent before implementation where useful. Leave resolution to the authorized reviewer.
- Record the observations, missed relationships and effort required. Compare with a conventional Git diff.

Start with a manual agent review of existing changes. If this does not expose enough variation, use a controlled application change later. Do not manufacture a production conflict or merge an unreviewed change.

## Relationships

- [Experiments](../experiments.md)
- [Acceptance](../../.intent-kit/capabilities/cap-002-acceptance.md)
- [Authorization and Delegation](../../.intent-kit/capabilities/cap-003-authorization-delegation.md)
- PR #1 and the framework PRs
- [Review of PRs #15 and #16](../semantic-review-pr15-pr16.md)

## Open questions

What information does an agent need to detect meaningful drift? When do explicit references help? Can prior evidence remain applicable without repeat verification? What can be established from a textual diff alone?

## Verification

Review this experiment plan for usefulness. No semantic merge engine, dependency graph or automated drift detection is implemented or claimed here.
