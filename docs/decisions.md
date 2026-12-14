# Intent Kit decisions

Framework decision index. The [application decision index](../examples/room-reservations/decisions.md) is separate. Linked records preserve detailed evidence. IDs are local navigation aids, not a mandatory framework schema.

## Established decisions

| Decision | Rationale, tradeoff or boundary | Origin / evidence |
| --- | --- | --- |
| F01 — Persistent system understanding, not just a compiler | Human understanding survives implementation changes; compilation is one consumer among extraction, synchronization and verification. | [Genesis §2](genesis.md#2-a-system-representation-not-just-a-compiler) |
| F02 — Natural language first; independently increase specification and verification precision | Avoid upfront formalization; add precision when useful. | [Genesis §1–3](genesis.md#how-the-idea-evolved), [manifesto](manifesto.md) |
| F03 — Eight provisional composable primitives | Represent intent, capability, decision, relationship, contract, implementation, verification and evidence without requiring a schema. | [README](../README.md), [genesis](genesis.md) |
| F04 — Markdown or YAML; defer custom language, compiler, runtime and schema | Existing formats suffice initially; tooling requires demonstrated need. Name Intent Kit does not imply a programming language. | [Bootstrap](bootstrap.md), [genesis §7](genesis.md#7-start-small-and-test-against-real-architectures) |
| F05 — AGENTS.md entry point; centralized, colocated, federated or mixed storage | Product capabilities cross repository and technology boundaries; no mandatory layout. | [Bootstrap](bootstrap.md#established-decisions), [genesis §2](genesis.md#2-a-system-representation-not-just-a-compiler) |
| F06 — Explicit and implicit capabilities coexist | Support legacy/unmodeled code; distinguish inferred behavior from established intent. | [Bootstrap](bootstrap.md), [genesis §1](genesis.md#1-precision-on-demand) |
| F07 — Framework and room reservation example initially share a repository but retain separate boundaries | Learn from practical application needs; domain is familiar and supports visual and concurrent behavior. | [Bootstrap](bootstrap.md), [experiments](experiments.md) |
| F08 — Human observation is legitimate verification; choose methods proportional to risk and scope | A legacy system may have no other verification. Methods differ in guarantees; do not impose a universal maturity ladder. | [Genesis §3](genesis.md#3-verification-is-independent-and-proportional), [manifesto](manifesto.md) |
| F09 — Verification is a capability with substitutable/composable providers | Preserve verification intent as implementations evolve; substitute only with compatible guarantees. | [Genesis §3](genesis.md#3-verification-is-independent-and-proportional), [manifesto](manifesto.md) |
| F10 — GitHub PRs are initial collaboration mechanism; chat, verbal and Slack acceptance may supply evidence | Avoid requiring redundant interactions; preserve revision, scope and provenance. | [Bootstrap](bootstrap.md), [Acceptance](../capabilities/acceptance.md) |
| F11 — Prepare the simplest suitable environment for the actual verifier and revision | Phone preview access failed; local checks did not establish human access. Partial environments may satisfy only their own scopes. | [PR #2](https://github.com/JasonMore/intent-kit/pull/2), [PR #5](https://github.com/JasonMore/intent-kit/pull/5), [preparation](../capabilities/prepare-verification.md) |
| F12 — Human-initiated merge constitutes acceptance | GitHub prevented approval under the same account; no duplicate comment needed. Account identity alone is insufficient attribution. | [PR #3](https://github.com/JasonMore/intent-kit/pull/3), [Acceptance](../capabilities/acceptance.md) |
| F13 — Separate verification, acceptance, authorization and execution | One instruction may express acceptance and authorization, but neither implies the other. Agent execution is not self-approval. | [PR #4](https://github.com/JasonMore/intent-kit/pull/4), [delegation](../capabilities/authorization-delegation.md) |
| F14 — Delegated merges require revision-bound permission and pre/post execution evidence | Preserve human decision and agent action separately; a changed head requires renewed permission. PR comments are the initial mechanism; do not publish private transcripts. | [PR #4](https://github.com/JasonMore/intent-kit/pull/4), [delegation](../capabilities/authorization-delegation.md) |
| F15 — Scope acceptance and verification independently; preserve historical evidence | Static preview acceptance did not establish server behavior; failed access blocks dependent review, not independent checks. Reassess applicability after changes; never transfer revision-bound authorization. | [PR #5](https://github.com/JasonMore/intent-kit/pull/5), [PR #1](https://github.com/JasonMore/intent-kit/pull/1) |
| F16 — Actionable agent suggestions become independent draft PRs | Preserve a reviewable backlog without repeated instructions; suggestions are not accepted decisions. Deduplicate overlapping proposals. | [PR #6](https://github.com/JasonMore/intent-kit/pull/6), [proposals](../capabilities/propose-changes.md) |
| F17 — Synchronize understanding and implementation in both directions | Detect implicit coupling and external drift; expose uncertainty rather than treating either artifact as automatically authoritative. | [Genesis §5](genesis.md#5-synchronization-and-collaboration), [manifesto](manifesto.md) |
| F18 — Reconcile concurrent intent before implementation | Git can merge incompatible requirements. Manual review before tooling; [PR #17](https://github.com/JasonMore/intent-kit/pull/17) demonstrated a clean textual merge with a failing integrated test. | [PR #7](https://github.com/JasonMore/intent-kit/pull/7), [experiment](semantic-review-pr15-pr16.md) |
| F19 — AI may maintain all artifacts, but preserve meaning and evidence | Avoid silent weakening of requirements or verification; documents need not remain immutable. | [Genesis §4](genesis.md#4-decisions-and-evidence-accumulate), [manifesto](manifesto.md) |
| F20 — Apply Intent Kit to itself; trust must rest on independent foundations | Reflexivity is not circular proof. Human judgment, observations, trusted execution or formal kernels remain necessary as appropriate. | [Genesis §6](genesis.md#6-reflexivity), [manifesto](manifesto.md) |
| F21 — Preserve consequential rationale, alternatives, tradeoffs, assumptions and revisit conditions | PR #10 preserved choices better than alternatives; record only actual historical reasoning. No mandatory separate ADR. | [PR #11](https://github.com/JasonMore/intent-kit/pull/11), [PR #13](https://github.com/JasonMore/intent-kit/pull/13) |
| F22 — Terse, precise, information-dense communication | Maintainer observed excessive verbosity; reference rather than repeat, retain necessary evidence; no fixed word limits. | [PR #12](https://github.com/JasonMore/intent-kit/pull/12) |
| F23 — Discoverable decision index, updated with substantive changes | Scattered records frustrated discovery; initial centralized Markdown index for this framework only. Update applicable record or state no consequential decision changed. | [PR #20](https://github.com/JasonMore/intent-kit/pull/20), [protocol](../AGENTS.md) |

## Decisions from 2026-12-14

- [Decision supersession](decisions/decision-supersession.md)
- [Engineering direction and enablement](decisions/engineering-direction-and-enablement.md)
- [Comprehension through relationships](decisions/comprehension-through-relationships.md)
- [Passive sidecar adoption](decisions/passive-sidecar-adoption.md)
- [Decisions as first-class records](decisions/decision-records-as-primitives.md)

## Accepted experiment directions (not implementation policy)

| Direction | Rationale / evidence |
| --- | --- |
| Start with a small monolith; compare monorepo, microservices, library and legacy later | Isolate architectural effects; avoid unnecessary formalization. [Experiments](experiments.md), [genesis §7](genesis.md#7-start-small-and-test-against-real-architectures) |
| Build stateful reservation slice | Expose persistence, concurrency, accessible preview and discovery needs. [PR #8](https://github.com/JasonMore/intent-kit/pull/8), realized in [PR #10](https://github.com/JasonMore/intent-kit/pull/10). |
| Manual semantic review before automation | Retrospective review and controlled concurrent change; [PR #7](https://github.com/JasonMore/intent-kit/pull/7), [PR #14](https://github.com/JasonMore/intent-kit/pull/14), [PR #17](https://github.com/JasonMore/intent-kit/pull/17). |
| Improve verification itself | Evaluate sensitivity to controlled defects, implementation correspondence and feedback loop; [PR #19](https://github.com/JasonMore/intent-kit/pull/19). Execution not established by plan acceptance. |

## Rejected or deferred

- [PR #9](https://github.com/JasonMore/intent-kit/pull/9): closed without merge; the empty workspace was a Codex mobile limitation, not an accepted framework initialization requirement. [Discovery record](reservation-slice.md#discovery-experiment).
- Initial Next.js/TypeScript/SQLite stack suggestion was not a framework requirement; application agent selected its own stack. [Bootstrap](bootstrap.md#provisional-implementation-choices).
- Agent self-approval remains an eventual goal, not current permission.
- Primitive identity, cross-repository reference resolution, automated synchronization, semantic merge, verification adapters and trusted foundation design remain open. [Manifesto](manifesto.md#open-design-questions).

## Maintenance and evidence limits

Backfilled from genesis, bootstrap, manifesto, current capability and application records, and PR #1–20 metadata/descriptions. Original conversations are not independently accessible from the repository. Merge metadata does not establish actor attribution or all verification outcomes. Historical completeness, unrecorded alternatives and rationale remain unknown; boundaries above are not invented historical criteria. Preserve superseded decisions through links. Update the applicable record/index with substantive changes or explicitly state that no consequential decision changed.
