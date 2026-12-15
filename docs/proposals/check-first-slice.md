# Proposal: Check-first development of a bounded capability

Status: proposed experiment.

For a future, independently selected reservation slice, define the applicable behavior, acceptance check and interface before implementation. Show the check rejects an absent or incorrect behavior where practical. Use a minimal agreed resource or complexity ceiling only if the slice has a meaningful budget; otherwise omit it. Track whether interface preparation helps parallel work and whether the check detects the expected failure.

Compare rework, review clarity, verification effort and unnecessary scaffolding with prior slices. Allow exploratory spikes and human observation; do not mandate test-first, fixed interfaces, a line-count cap or formal verification for every change. Interface evolution remains permissible through explicit decisions.

Related: [dec-002](../../.intent-kit/decisions/dec-002-natural-language-first-independently-increase-specification-and-verification.md), [dec-033](../../.intent-kit/decisions/dec-033-improve-verification-itself.md), [verification improvement experiment](verification-improvement-experiment.md). Reuse that experiment's method for controlled failures rather than create another verifier-quality workflow. This proposal tests ordering and coordination for new development, not existing verifier sensitivity.

Source: [LLP 1177.010](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/1177.010-how-a-piece-is-written.principle.md), draft check-first principle. Its exact-specific ceilings and gates are not adopted.
