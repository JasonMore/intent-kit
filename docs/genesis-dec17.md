# Genesis of Intent Kit — December 17, 2026

Continuation of [Genesis, December 14](genesis-dec14.md), covering December 15–17. This is a historical synthesis of the design conversation and public research, not a new specification. Established decisions remain in [the primitive directory](../.intent-kit/decisions/).

## A complementary ecosystem

The December 14 discussion identified Chopin and PDD Kit as complementary rather than competing approaches. The subsequent research widened that perspective. Collaborative planning, knowledge persistence, agent orchestration, implementation and verification are distinct concerns, even when a product addresses several of them.

Intent Kit does not need to own the entire engineering environment. Its representation should remain useful when the surrounding tools change. An agent execution system may consume understanding, act within delegated authority and return evidence. A collaboration interface may help a human refine intent and establish decisions. Verification tools may evaluate specific properties without defining all system behavior.

The [README ecosystem section](../README.md#ecosystem) captures the conceptual composition. Public research includes [Chopin](https://githubnext.com/projects/chopin/), [PDD Kit](https://githubnext.com/projects/pdd-kit/), [TanStack Oracles](https://tanstack.com/oracles), [LLP](https://github.com/ccheever/llp), [Reforge](https://reforge.build/), [Superego](https://superego.githubnext.com/) and [Hive](https://hive.githubnext.com/). No integration or dependency was selected.

```mermaid
flowchart TD
    H["Human direction"] <--> C["Collaboration and interaction"]
    C <--> U["Persistent system understanding"]
    U <--> A["Agent orchestration"]
    A --> I["Implementation"]
    U --> V["Verification providers"]
    I --> V
    V --> E["Scoped evidence"]
    E --> U
```

## Linked Literate Programming and Exact3

The [Pragmatic Engineer article on Exact](https://newsletter.pragmaticengineer.com/p/exact-deepdive) introduced Linked Literate Programming (LLP), a methodology in which interconnected design documents guide agents. This was the closest concrete representation encountered so far.

LLP provides stable references, orientation and reference validation. Exact3 uses those mechanisms at scale. Its [design map at the reviewed revision](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/0000-exact3.explainer.md) connects values, principles, decisions, research, specifications and implementation plans. It distinguishes provisional interfaces from settled choices and records conditions for reconsideration. Its prior implementation, Exact2, serves as a behavioral reference during reconstruction.

The discussion recognized equivalents of all eight Intent Kit primitives within that design corpus. The difference is emphasis: LLP provides a concrete document methodology, while Intent Kit seeks composable understanding independent of a particular representation. LLP may be useful for discovery and storage; adopting it remains an open question.

The earlier preference against duplicate canonical indexes still applies. An orientation view may be useful if derived from or linked to canonical records. Reference tooling should be evaluated before inventing a new syntax. The three-digit convention remains unchanged.

## A conflict decision is another decision

Exact3's [values document](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/1206-exact3-values.principle.md) makes recurring trade-offs explicit. The discussion initially treated this as a potential new concern. Jason pointed out that a decision resolving a conflict is itself a decision.

Existing primitives can express a one-time resolution or a reusable policy that governs later decisions through relationships. Scope, rationale, assumptions and exceptions remain relevant. A downstream commitment can remain provisional until sufficient evidence exists.

No separate value, priority or conflict primitive was found necessary. Confidence numbers are optional, not an established requirement. See [dec-021](../.intent-kit/decisions/dec-021-preserve-consequential-rationale-alternatives-tradeoffs-assumptions-and-revisit.md), [dec-024](../.intent-kit/decisions/dec-024-decision-supersession.md) and [the proposed experiment](proposals/decision-dependencies.md).

## Verification and reconstruction

An oracle need not be a new executable model. It may be an earlier implementation or an appropriate external reference. Such a reference is useful only within its stated scope: legacy behavior may be incorrect or intentionally superseded. Formal proofs, tests and observation provide different guarantees.

The research into Exact3's [verifiability](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/1172.024-verifiability-at-full-speed.rfc.md), [verification spine](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/1201-a-verification-spine.rfc.md) and [check-first principle](https://github.com/expo/exact3/blob/c17aa213f30b86e9b812199a59a91db5e935fb87/llp/1177.010-how-a-piece-is-written.principle.md) motivated five independently reviewed proposals, subsequently merged:

| PR | Experiment |
| --- | --- |
| [29](https://github.com/JasonMore/intent-kit/pull/29) | [Provisional decisions and governing trade-offs](proposals/decision-dependencies.md) |
| [30](https://github.com/JasonMore/intent-kit/pull/30) | [Stable references and selective discovery](proposals/reference-discovery.md) |
| [31](https://github.com/JasonMore/intent-kit/pull/31) | [Reconstruction using a prior implementation as oracle](proposals/reconstruction-oracle.md) |
| [32](https://github.com/JasonMore/intent-kit/pull/32) | [Claim-level evidence and verification transfer](proposals/claim-evidence.md) |
| [33](https://github.com/JasonMore/intent-kit/pull/33) | [Check-first development](proposals/check-first-slice.md) |

These are experiments, not evidence that the approaches work or universal policy changes.

The next suggested experiment is reconstruction. Supply a fresh implementing agent with existing understanding without first repairing it to make reconstruction succeed. Keep the original source with a separate evaluator where practical. Report any original-source access. Compare observable behavior, but adjudicate differences against intent and contracts rather than assuming the earlier implementation is correct.

```mermaid
flowchart TD
    U["Existing understanding"] --> A["Fresh implementation agent"]
    A --> N["Reconstructed implementation"]
    O["Original implementation"] --> V["Separate evaluator"]
    N --> V
    U --> V
    V --> E["Evidence and discrepancies"]
    E --> D{"Classify difference"}
    D --> M["Missing or ambiguous understanding"]
    D --> B["Reconstruction defect"]
    D --> L["Legacy defect or intentional change"]
    D --> S["Equivalent within evaluated scope"]
    M --> U
```

Failure can be valuable: it identifies what understanding is absent, implicit, inaccessible or unnecessarily coupled to the original implementation. No reconstruction result has yet been established in this account.

## Understanding through time

GitHub Next's public [Universe presentation](https://githubnext.com/talks/whats-next-with-github-next/) and the exploration of collaboration tools prompted a discussion of goals, decisions and efforts.

An effort may be understood as a scoped intent to change a system, with related proposed decisions, capabilities, implementation activity and evidence. Operational scheduling, assignments and progress can remain in an external work system. The existing primitives may be sufficient to describe the transformation without making Effort another primitive.

Jason emphasized that understanding a system through time was already the intended outcome. The conversation corrected the earlier framing: evolution is foundational, not an optional extension.

```mermaid
flowchart TD
    P["Past: historical understanding and evidence"] --> C["Present: applicable understanding"]
    C --> F1["Possible future A"]
    C --> F2["Possible future B"]
    F1 --> R["Reconcile concurrent intent"]
    F2 --> R
    R --> N["New understanding and implementation"]
    N --> E["New scoped evidence"]
    E --> C
```

The ability to answer temporal questions is not the same as checking out a Git revision. Decision acceptance, persistence, implementation, verification and release are separate events; their order can vary. A decision may apply to one release, environment or capability but not another. An observation may become known after the event it describes. Proposed alternatives may never become implemented behavior.

Roadmaps and changelogs could be projections of this understanding, supplemented by operational planning information. A historical view should preserve what was known then, not replace it with current knowledge. A present view should distinguish applicable decisions from stale evidence. A future view should distinguish proposals from commitments.

The existing semantic reservation reconciliation illustrates competing futures on a small scale. Broader temporal reasoning across simultaneous efforts and repositories remains unverified. The reconstruction experiment should also ask whether a fresh agent can explain why behavior evolved, which decisions were superseded, what evidence remains applicable and what a future change affects. This is an evaluation direction, not a mandatory temporal schema or new primitive.

## Code is memory

The [Syntax conversation with Lauren Tan (Poteto)](https://syntax.fm/show/1064/stop-writing-markdown-for-your-ai/transcript) challenged the assumption that persistent agent memory should primarily be natural-language documentation.

Types, lint rules, architectural boundaries, executable models and tests encode engineering knowledge. Where an environment already prevents a class of invalid behavior, repeatedly explaining the same prohibition to each agent can be wasteful. Natural language still has value for intent, rationale, trade-offs and decisions that cannot yet be expressed mechanically.

The conversation reinforced representation independence. A primitive need not correspond to a Markdown file. A contract may be expressed in types or a database constraint; its verification may be an existing test. Link these artifacts where useful instead of duplicating their content.

```mermaid
flowchart TD
    D["Intent and decision"] --> K["Contract"]
    K --> N["Natural-language expression"]
    K --> M["Executable constraint where appropriate"]
    N --> U["Discoverable understanding"]
    M --> V["Verification or enforcement"]
    V --> E["Observed evidence"]
    E --> U
```

Persistence, comprehension and enforcement are different properties. A lint rule can enforce a syntactic restriction without explaining the business rationale. A document can explain an invariant without enforcing it. Evidence must distinguish what a mechanism prevents, what it evaluates and what it does not establish.

Progressive enhancement should reduce repeated interpretation where practical, not maximize formalization or eliminate useful documentation. This follows [dec-002](../.intent-kit/decisions/dec-002-natural-language-first-independently-increase-specification-and-verification.md), [dec-004](../.intent-kit/decisions/dec-004-markdown-or-yaml-defer-custom-language-compiler-runtime.md) and [dec-019](../.intent-kit/decisions/dec-019-ai-may-maintain-all-artifacts-but-preserve-meaning.md). The earlier conformance review already exposed the cost of stale references and statuses.

## Improve the environment, not just the output

The wider research reinforced the engineer's complementary roles of direction and enablement. When agents repeatedly encounter a problem, investigate whether the cause is missing understanding, inadequate tools, unclear relationships or weak verification. Improve the relevant capability and evaluate whether subsequent work benefits.

```mermaid
flowchart TD
    A["Engineering activity"] --> B["Observe failure or friction"]
    B --> C["Identify missing understanding or capability"]
    C --> D["Establish or refine decision"]
    D --> E{"Useful mechanical constraint?"}
    E -->|"Yes"| F["Improve implementation or verification"]
    E -->|"Not yet"| G["Preserve explicit understanding"]
    F --> V["Evaluate improvement"]
    G --> V
    V --> A
```

This is not authority for unrestricted self-modification. Evidence, decision acceptance and execution authorization remain distinct. See [dec-025](../.intent-kit/decisions/dec-025-engineering-direction-and-enablement.md) and [dec-039](../.intent-kit/decisions/dec-039-evaluate-conformance.md).

## State at the end of this account

At [6b34b6f](https://github.com/JasonMore/intent-kit/tree/6b34b6fc47d658beb0c1f8860cea8475af8ac093), the framework retains 39 decision records and five capabilities. The five Exact3-inspired proposal documents exist on main. The earlier Genesis documents contain illustrative diagrams, and the README includes an ecosystem map and comparison table. No open PRs were returned at the baseline check.

The suggested sequence is reconstruction, stronger verification and claim-level evidence, reference discovery, check-first capability evolution, and passive brownfield adoption. Fresh-agent decision capture remains a separate outstanding experiment. These priorities are recommendations, not evidence of execution or a binding schedule.

The central learning of this period: **Intent Kit should accumulate understanding, not text, and preserve the evolution of that understanding rather than just its current state.** Its representations may be natural language, executable artifacts or external systems. The next step is to establish through experiments whether those representations are sufficient.

## Provenance

Agent-authored synthesis of the design conversations since December 14, existing repository records and publicly discussed research. Linked research was considered conceptually; reported results were not independently reproduced. Private coworker communications and internal project details are excluded. This account adds no canonical decision, acceptance evidence or claim of successful experimental execution. Historical completeness and human review remain open.
