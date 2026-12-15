# Proposal: Provisional decisions and governing trade-offs

Status: proposed; no accepted policy change.

Use existing decisions and relationships to represent a choice under evaluation, the evidence that could reverse it, and downstream commitments that remain provisional. A conflict-resolution policy is itself a decision, not a new primitive. Link the decisions it governs and state scope; distinguish a one-time resolution from reusable precedence. Do not require confidence numbers, global ranking, or a separate value primitive.

Example: a reservation duration policy may govern a UI choice; the UI must not harden an unresolved duration assumption. When evidence reverses a choice, apply dec-024 rather than overwrite history.

Extends [dec-021](../../.intent-kit/decisions/dec-021-preserve-consequential-rationale-alternatives-tradeoffs-assumptions-and-revisit.md), [dec-024](../../.intent-kit/decisions/dec-024-decision-supersession.md) and [dec-018](../../.intent-kit/decisions/dec-018-reconcile-concurrent-intent-before-implementation.md). These already support rationale and supersession; the proposed addition is discoverable provisional dependencies and governing decisions.

Evaluation: choose two legitimate conflicting application goals, record their scoped resolution and an unresolved downstream choice, then ask a fresh reviewer which interfaces may be committed to and what evidence would reopen the choice. Compare with existing records. No automatic enforcement.

Sources: [LLP 0000](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/0000-exact3.explainer.md), [LLP 1206](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/1206-exact3-values.principle.md).
