# Intent Kit decisions

This index makes consequential framework decisions discoverable. Linked records retain rationale, evidence and history. The reference application has separate understanding.

## Established decisions

| Decision | Rationale / source |
| --- | --- |
| Natural language first; add precision independently as needed | [Genesis §1–3](genesis.md#how-the-idea-evolved), [manifesto](manifesto.md) |
| Markdown or YAML; no required serialization or compiler | [Bootstrap](bootstrap.md#established-decisions), [genesis §7](genesis.md#7-start-small-and-test-against-real-architectures) |
| AGENTS.md as entry point; centralized, colocated, federated or mixed understanding | [Bootstrap](bootstrap.md#established-decisions) |
| Explicit and implicit capabilities coexist | [Bootstrap](bootstrap.md#established-decisions) |
| Develop framework and reference application in one repository with separate boundaries | [Bootstrap](bootstrap.md#established-decisions) |
| Human observation is valid verification; methods proportional to risk | [Genesis §3](genesis.md#3-verification-is-independent-and-proportional), [manifesto](manifesto.md) |
| Prepare verification for the actual verifier and revision; distinguish blocked access from results | [Capability](../capabilities/prepare-verification.md), [PR #2](https://github.com/JasonMore/intent-kit/pull/2), [PR #5](https://github.com/JasonMore/intent-kit/pull/5) |
| Human-initiated merge constitutes acceptance; acceptance may be scoped | [Capability](../capabilities/acceptance.md), [PR #3](https://github.com/JasonMore/intent-kit/pull/3), [PR #5](https://github.com/JasonMore/intent-kit/pull/5) |
| Delegated merge needs explicit revision-bound authorization | [Capability](../capabilities/authorization-delegation.md), [PR #4](https://github.com/JasonMore/intent-kit/pull/4) |
| Actionable suggestions become independent draft PRs | [Capability](../capabilities/propose-changes.md), [PR #6](https://github.com/JasonMore/intent-kit/pull/6) |
| Reconcile intent before implementation when concurrent changes conflict | [Manifesto](manifesto.md#merge-intent-before-implementation), [experiment plan](proposals/semantic-review-experiment.md) |
| Preserve consequential decision rationale, alternatives, tradeoffs and revisit conditions | [PR #11](https://github.com/JasonMore/intent-kit/pull/11), [agent protocol](../AGENTS.md#working-rules) |
| Keep understanding and communication terse; avoid duplication | [PR #12](https://github.com/JasonMore/intent-kit/pull/12), [agent protocol](../AGENTS.md#working-rules) |

| Evaluate substantive framework changes against applicable manifesto principles and established decisions | [Evaluate Conformance](../capabilities/evaluate-conformance.md); decision-accumulation drift exposed the need for explicit conformance evidence. |

## Open decisions

- Representation and identity of primitives; reference resolution across repositories.
- Automated synchronization, semantic merge, and verification-provider integration.
- Conditions for agent self-approval.
- See [manifesto open questions](manifesto.md#open-design-questions) and [bootstrap](bootstrap.md).

Accepted experiment plans do not establish their candidate implementation choices. See [semantic review](proposals/semantic-review-experiment.md) and [verification improvement](proposals/verification-improvement-experiment.md).

## Maintenance

This initial index is reconstructed from existing repository records, not a complete transcript. Missing rationale and alternatives remain unknown. Keep consequential decisions reachable from the appropriate system entry point, with links to rationale, provenance, affected understanding and evidence. Update existing entries when decisions change; retain superseded decisions through linked history. Do not duplicate full records or silently promote proposals to established decisions.
