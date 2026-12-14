# Propose Changes

## Intent

Preserve actionable engineering suggestions as independent, reviewable proposals so that useful ideas are not lost when a conversation changes direction.

## Decisions

- A suggestion is not an accepted decision or authorization to implement or merge.
- Preserve the proposed change, rationale, motivating evidence, affected capabilities, dependencies, and unresolved questions.
- Prefer small, independently reviewable proposals. Combine changes when they cannot meaningfully be reviewed separately.
- Check existing proposals before creating another. Update or reference an overlapping proposal rather than duplicating it.
- Preserve alternatives and deferred decisions without promoting them to established requirements.
- Use the simplest useful representation; a documentation-only proposal is sufficient when implementation is premature.

## Initial implementation: Intent Kit

When an agent recommends an actionable change to Intent Kit, create a separate draft GitHub PR without requiring the maintainer to explicitly request it. Use a concrete specification change or a clearly labeled proposal document. Avoid speculative implementation and unrelated application changes.

A draft PR is a backlog entry, not a commitment. Include its link in the response. If creation is blocked, report the blocker and preserve the suggestion in the conversation. If the maintainer requests a PR for review rather than a suggestion, open it as ready for review.

The maintainer can choose to refine, defer, close, or accept a proposal. Do not mark a draft ready, merge it, or infer acceptance merely because it exists unless authorized. Track dependencies and reconcile overlapping changes before merge.

## Relationships

- [Acceptance](cap-002-acceptance.md): acceptance is distinct from proposing a change.
- [Authorization and Delegation](cap-003-authorization-delegation.md): permission to create draft proposals does not grant merge or execution authority.
- Synchronization: proposals may need reconciliation as the accepted baseline evolves.

## Verification

Confirm that each actionable suggestion has a discoverable proposal, a distinct scope, and an accurate pending status. Confirm that a draft does not change the accepted baseline.

## Origin

The maintainer requested automatic draft PRs for suggestions on December 11, 2026, after the scoped acceptance discussion. The objective is an independently reviewable backlog of proposed changes, without repeated human instructions.
