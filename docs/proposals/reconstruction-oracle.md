# Proposal: Reconstruction with an existing implementation as oracle

Status: proposed experiment.

Reconstruct a bounded reservation capability from its accumulated intent, decisions, contracts and verification records in an isolated branch or sandbox. Keep the previous implementation available to a separate evaluator as a behavioral reference. Do not require copying its architecture or source. Report any source access by the implementing agent rather than claiming independent reconstruction.

Compare both implementations on the same inputs and observable outcomes, including interval boundaries, minimum duration, conflicts and adjacency. Use existing contracts to adjudicate differences; distinguish intended changes, legacy defects, unspecified behavior and reconstruction failures. Preserve revision, scenarios, assumptions and mismatches. Do not treat parity as proof of correctness or replace concurrency/persistence checks with parity.

Measure missing understanding, clarification needs and implementation-specific dependencies. A failure may reveal insufficient understanding rather than a defective generator. No production replacement or required oracle provider.

Related: [dec-001](../../.intent-kit/decisions/dec-001-persistent-system-understanding-not-just-a-compiler.md), [dec-009](../../.intent-kit/decisions/dec-009-verification-is-a-capability-with-substitutable-composable-providers.md), [dec-017](../../.intent-kit/decisions/dec-017-synchronize-understanding-and-implementation-in-both-directions.md). Distinct from the existing verification sensitivity experiment: this tests reconstruction and reference behavior, not verifier mutation sensitivity.

Source: [LLP 0000](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/0000-exact3.explainer.md) describes exact2 as exact3's behavioral reference.
