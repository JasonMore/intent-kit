# Proposal: Claim-level evidence and verification transfer

Status: proposed experiment.

For one existing reservation contract, express individual verification claims and associate each with the check, executor/configuration, revision, observation, assumptions, coverage and verdict. Preserve distinctions among human observation, empirical tests, bounded exhaustive checks, formal proofs, falsified claims and untested obligations. No universal verdict vocabulary or receipt schema is required.

Change one relevant configuration or implementation dependency in an isolated experiment. Ask which claims still apply, which require a correspondence argument and which must be rerun. A historical pass must not become a current pass merely because the requirement text is unchanged. Record evidence of equivalence only for observations actually evaluated.

Extends [dec-015](../../.intent-kit/decisions/dec-015-scope-acceptance-and-verification-independently-preserve-historical-evidence.md) and [dec-009](../../.intent-kit/decisions/dec-009-verification-is-a-capability-with-substitutable-composable-providers.md). Coordinate with the [verification improvement experiment](verification-improvement-experiment.md); do not duplicate its controlled-defect work. This experiment isolates the granularity and portability of evidence.

Sources: [LLP 1172.024](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/1172.024-verifiability-at-full-speed.rfc.md), [LLP 1201](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/1201-a-verification-spine.rfc.md), especially receipt executors. These are draft Exact3 designs, not independently established guarantees.
