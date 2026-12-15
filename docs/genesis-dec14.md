# Genesis of Intent Kit — December 14, 2026

Continuation of [Genesis, December 11](genesis.md). This historical account records how the project evolved through experiments, design conversations and corrective work. Canonical decisions live in [the primitive directory](../.intent-kit/decisions/), not in this narrative. It is not a transcript or a new specification.

## From declaring principles to practicing them

The first reference application progressed from synthetic room browsing to persistent reservations. The implementation used SQLite transactions to protect against concurrent overlapping reservations. Human acceptance of an interactive preview established a useful but bounded result; it did not replace other verification.

Two independent changes exposed a semantic conflict: one allowed 15-minute bookings, the other required a 30-minute minimum. Git could combine the changes textually while the integrated behavior contradicted their respective intent. The review distinguished endpoint precision from minimum duration and reconciled them before implementation: quarter-hour endpoints, a 30-minute minimum, and a one-hour default. The reconciled version was tested separately. The individual branches were eventually closed, not merged.

Sources: [PR #10](https://github.com/JasonMore/intent-kit/pull/10), [#14](https://github.com/JasonMore/intent-kit/pull/14), [#17](https://github.com/JasonMore/intent-kit/pull/17), [#18](https://github.com/JasonMore/intent-kit/pull/18), [experiment evidence](semantic-review-pr15-pr16.md).

This is a concrete illustration of why a semantic change and its verification must be distinguishable from a source diff. It also reinforces the need to preserve the scope of evidence as the system evolves.

```mermaid
flowchart TD
    B["Common base: 30-minute grid"] --> A["PR 15: quarter-hour endpoints"]
    B --> M["PR 16: 30-minute minimum"]
    A --> G["Clean textual merge"]
    M --> G
    G --> F["Integrated test fails"]
    F --> R["PR 17: reconcile intended behavior"]
    R --> N["PR 18: 15-minute endpoints, 30-minute minimum"]
    N --> E["Separate integrated verification"]
```

## Verification itself must improve

The discussion considered verification patterns, including controlled defects that reveal whether a verifier detects violations rather than merely reporting success. An accepted experiment direction separates the adequacy of the verification method from correctness of the implementation being evaluated. The correspondence between verifier, property and revision matters.

See [PR #19](https://github.com/JasonMore/intent-kit/pull/19) and [verification improvement experiment](proposals/verification-improvement-experiment.md). Acceptance of the experiment plan is not evidence of its execution.

*Proposed verification-sensitivity experiment, not an executed result:*

```mermaid
flowchart TD
    P["Property to establish"] --> V["Verification method"]
    P --> D["Introduce a controlled violation"]
    D --> V
    V --> Q{"Violation detected?"}
    Q -->|"Yes"| E["Record sensitivity evidence"]
    Q -->|"No"| R["Investigate verification weakness"]
    R --> V
```

## Decisions were not accumulating as intended

Jason noticed that the project had declared decision accumulation in the original Genesis but was not consistently practicing it. Choices were scattered across conversations, PRs and documents. The first correction was a centralized decision index and a retrospective backfill ([#20](https://github.com/JasonMore/intent-kit/pull/20), [#21](https://github.com/JasonMore/intent-kit/pull/21)).

That improved discovery but exposed another problem: a growing table combined independent choices into one document. Replacing a row with a link to a separate record merely created another representation to maintain. Jason challenged the need for the table itself.

The eventual direction was independent records, direct discovery and views derived when needed. A decision can be superseded without losing its original rationale, assumptions, scope or evidence. Exceptions belong within the applicable decision, rather than introducing another primitive. An ineffective implementation and an ineffective original decision are different findings; the latter may require a new decision, not just a code fix.

```mermaid
flowchart TD
    D["Established decision"] --> I["Implementation"]
    I --> V["Evaluate behavior and intent"]
    V -->|"Aligned and effective"| E["Preserve decision and evidence"]
    V -->|"Decision remains valid; implementation ineffective"| F["Correct implementation"]
    V -->|"Decision itself needs revision"| N["New decision"]
    N -->|"Supersedes"| D
    N --> I
    F --> V
```

See [dec-024](../.intent-kit/decisions/dec-024-decision-supersession.md), [dec-028](../.intent-kit/decisions/dec-028-decision-records-as-primitives.md), [dec-036](../.intent-kit/decisions/dec-036-record-layout.md).

## The engineer as director and enabler

Greater autonomy does not imply that engineers stop implementing. Jason described two complementary responsibilities: direct the system at a high level, and descend into implementation when missing capabilities, connections or verification mechanisms prevent delegated work from succeeding. Improving the environment in which an agent acts can be more valuable than correcting its current output.

Authority and confidence remain separate. Better verification can justify future delegation, but it does not grant permission by itself.

```mermaid
flowchart TD
    H["Engineer"] --> D["Direct: intent, decisions and constraints"]
    H --> B["Enable: build missing capabilities and connections"]
    D --> A["Agent execution within authorized scope"]
    B --> A
    A --> E["Implementation and verification evidence"]
    E --> H
```

See [dec-025](../.intent-kit/decisions/dec-025-engineering-direction-and-enablement.md).

## Comprehension is a measure of value

A persistent representation should allow humans and agents to correlate capabilities, decisions, relationships and downstream effects without reading every line of code. The objective is selective investigation, not hiding the implementation. An incomplete representation must still be useful and must expose unknown or inferred relationships.

Different views of that understanding can serve different users: semantic review, change-impact analysis, relationship exploration and more visual presentations of decisions. These are possible projections, not additional sources of truth.

A related adoption experiment emerged for an active project: maintain a separate sidecar repository that accumulates understanding from authorized development activity without intervening in the source project. This differs from building a new system with Intent Kit from the outset or retrospectively describing an existing one. The initial experiment is observation only; no write-back, enforcement or automatic source changes.

See [dec-026](../.intent-kit/decisions/dec-026-comprehension-through-relationships.md) and [dec-027](../.intent-kit/decisions/dec-027-passive-sidecar-adoption.md). No external project or toolchain was selected.

*Proposed passive sidecar experiment: the observation path is deliberately one-way.*

```mermaid
flowchart TD
    subgraph S["Active source project"]
        P["Pull requests and issues"]
        C["Code and tests"]
    end
    P -->|"Authorized observation"| K["Sidecar: accumulated understanding"]
    C -->|"Authorized observation"| K
    K --> V["Comprehension and impact views"]
    K --> E["References, provenance and uncertainty"]
```

## Make the eight primitives visible

Jason expected to open the Intent Kit repository and find its own understanding organized under .intent-kit/:

```text
.intent-kit/
  intent.md
  capabilities/
  decisions/
  relationships/
  contracts/
  implementation/
  verification/
  evidence/
```

The distinction between the last three became clearer. Implementation records explain how a capability is realized, including agent instructions and existing tools. Verification records describe reusable methods for evaluating behavior. Evidence records preserve actual observations and results with their scope and revision.

*Illustrative connections between the eight primitives, not a mandatory schema:*

```mermaid
flowchart TD
    I["Intent"] --> C["Capability"]
    D["Decision"] -->|"Shapes"| C
    R["Relationship"] -->|"Connects"| C
    C --> M["Implementation"]
    D --> K["Contract"]
    K --> V["Verification"]
    M --> V
    V --> E["Evidence"]
    E -.->|"Informs later choices"| D
```

Relationships can initially remain direct links; contracts can remain natural language. No new schema, mandatory graph, empty placeholder directory or universal repository layout is required.

The framework and reservation application retain separate system roots. PR #25 migrated both decision tables and the four framework capabilities. Other primitive directories are populated as useful records emerge, not simply to complete the tree.

See [PR #23](https://github.com/JasonMore/intent-kit/pull/23), [#24](https://github.com/JasonMore/intent-kit/pull/24), [#25](https://github.com/JasonMore/intent-kit/pull/25).

## Naming and identity

The naming discussion considered unpadded counters, ISO-style dates, compact dates, timestamps, alphabetic length prefixes and fixed-width counters. Unpadded counters fail lexical sorting; date-based identifiers add length and collision concerns; length prefixes add an unfamiliar encoding.

Jason selected lowercase three-letter primitive prefixes with three-digit counters, starting at 001. The root intent remains a singleton. Dates and explicit references serve chronology and causality, rather than overloading identity.

The limitation is deliberate: lexical ordering fails at 1000. Jason expects that the project may reach that boundary. Evolving the convention while preserving identity and references will itself be a useful test of Intent Kit. No replacement convention was selected.

See [dec-037](../.intent-kit/decisions/dec-037-record-naming.md). The historical combined choice remains [dec-029](../.intent-kit/decisions/dec-029-record-layout-and-naming.md).

## Capture at agreement, not as an implementation afterthought

The naming discussion exposed the original problem again. The agent waited until migration to persist the decision and combined naming with repository layout. Jason asked why the conversation had not resulted in a new decision record.

The correction was not another primitive. It was a more precise operational trigger: persist consequential decisions when agreement occurs, even if implementation is not requested. A decision-only PR is sufficient. If writes are blocked or explicitly deferred, report the uncaptured decision and limitation. Do not convert suggestions into accepted decisions or treat capture as authorization to implement or merge.

PR #26 separated the layout and naming records, established the trigger and defined a behavioral experiment for a fresh agent. A merged instruction is not evidence that future agents will follow it.

```mermaid
flowchart TD
    S["Discuss alternatives"] --> A{"Consequential decision established?"}
    A -->|"No"| S
    A -->|"Yes"| P{"Persistence available and permitted?"}
    P -->|"No"| B["Report uncaptured decision and blocker"]
    P -->|"Yes"| R["Persist independent decision record"]
    R --> Q{"Implementation authorized?"}
    Q -->|"No"| E["Decision-only PR is sufficient"]
    Q -->|"Yes"| I["Implement within scope"]
    I --> V["Verify and record evidence"]
```

See [dec-038](../.intent-kit/decisions/dec-038-capture-at-agreement.md), [ver-001](../.intent-kit/verification/ver-001-decision-capture.md), [PR #26](https://github.com/JasonMore/intent-kit/pull/26).

## Reflexivity requires observed conformance

The project then reconciled its earlier conformance proposal with the new structure. The agent persisted dec-039 before implementing the capability, followed by cap-005, ver-002 and evd-002.

The first scoped review found actual drift: obsolete pending statuses on accepted records and two references to relocated files. The PR corrected those findings. It also confirmed the presence of independent numbered records and absence of the old aggregate tables. The historical decision-capture deviation remained visible rather than being erased by the corrective policy.

This is an initial example of Intent Kit applying its own method: establish intent, observe divergence, reconcile and retain evidence. It was a self-review, not a complete or independent audit.

```mermaid
flowchart TD
    D["Established intent and decisions"] --> V["Evaluate actual practices"]
    V --> F["Observed drift: stale statuses and broken links"]
    F --> R["Correct references and status"]
    V --> E["evd-002: retain findings and limits"]
    R --> E
    E -.-> U["Future independent and behavioral review"]
```

See [PR #22](https://github.com/JasonMore/intent-kit/pull/22), [dec-039](../.intent-kit/decisions/dec-039-evaluate-conformance.md), [cap-005](../.intent-kit/capabilities/cap-005-evaluate-conformance.md), [evd-002](../.intent-kit/evidence/evd-002-initial-conformance-review.md).

## Related research: complementary tools

A teammate shared [Chopin](https://githubnext.com/projects/chopin/) and [PDD Kit](https://githubnext.com/projects/pdd-kit/) from GitHub Next. The conversation interpreted Chopin's collaborative planning and decision capture as a possible interface to persistent understanding, and PDD Kit's proof-driven approach, including its decision cards and Rust verification, as a possible verification provider.

Jason observed that these approaches did not seem mutually exclusive and compared PDD Kit to [TanStack Oracles](https://tanstack.com/oracles). The analogy concerns complementary methods, not identical guarantees: an executable behavioral model can evaluate observed behavior, while formal verification establishes specified properties under stated assumptions. Human review and empirical tests remain useful alongside proofs.

This reinforces the existing direction of composing verification capabilities instead of building a universal verification engine. The discussion was based on published project descriptions and conceptual comparison, not hands-on integration. No dependency, architectural change or integration was selected.

*Conceptual composition only; no integration was selected or implemented.*

```mermaid
flowchart TD
    H["Human and agent collaboration"] --> K["Persistent system understanding"]
    C["Chopin: collaborative planning"] -.-> K
    K --> V["Verification capability"]
    V --> O["TanStack Oracles: behavioral models"]
    V --> P["PDD Kit: proof-driven verification"]
    V --> T["Human review and empirical tests"]
    O --> E["Scoped evidence"]
    P --> E
    T --> E
    E --> K
```

## State at the end of this account

The repository at [588f7e6](https://github.com/JasonMore/intent-kit/tree/588f7e65bed4bd22a0225a68d038f8763aa936be) has 39 framework decision records and five framework capability records. The reservation experiment retains its own decision namespace. The previous reservation proposals #15/#16 are closed; #22–#26 are merged.

Outstanding work includes fresh-agent verification of decision capture, independent conformance review, verification sensitivity experiments, broader link and historical completeness checks, comprehension evaluation and passive sidecar adoption.

The day's central learning is that durable understanding is not produced merely by declaring a framework. It must accumulate through the ordinary act of engineering. The corrective changes made today should themselves become evidence for evaluating that claim.

## Provenance

Agent-authored historical synthesis of December 14 design conversations and repository records. The original conversations and private teammate context are not published. The account preserves selected technical lessons, not every utterance. Source PRs and canonical records govern current decisions; this document does not establish new policy, human acceptance or successful behavioral verification.
