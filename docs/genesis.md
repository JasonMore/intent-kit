# Genesis of Intent Kit

Date: December 11, 2026

This document records the origin of Intent Kit, the alternatives considered, and the intended end state. It summarizes the founding conversation between Jason More and ChatGPT. It is a historical account, not a complete transcript or a normative specification.

## The original question

Jason began with an analogy to the transition from assembly to C. As AI becomes capable of implementing increasingly complex software, could humans operate at another level of abstraction?

The initial idea was a human-readable higher-level language that AI could interpret and compile into conventional software. It could start with fuzzy intent and acquire types, constraints and more precise semantics as needed. React Native was another analogy: high-level primitives can be realized through different target platforms. Lean inspired the idea of maintaining a rigorous model of what the system actually does, so that humans can understand the result rather than only the original request.

The motivation was not to eliminate engineering judgment. It was to retain human understanding and control as the cost of generating implementation falls.

*The abstraction analogy, not a prescribed compilation pipeline:*

```mermaid
flowchart TD
    H["Human intent and judgment"] --> U["Higher-level system understanding"]
    U --> A["AI-assisted implementation"]
    A --> C["Conventional software"]
    C --> O["Observed behavior"]
    O -->|"Evidence and feedback"| U
```

## Influences and alternatives

The discussion surveyed several approaches. These are inspirations and avenues for investigation, not selected dependencies or claims that their current implementations meet Intent Kit's needs.

| Influence | Contribution to the discussion |
| --- | --- |
| C and assembly | A new abstraction can make lower-level implementation details less central to everyday engineering. |
| React Native | High-level primitives can have multiple platform-specific realizations. |
| JavaScript and TypeScript | Precision can be introduced incrementally; untyped code and implicit coupling remain important at the boundaries. |
| [Documentation First](https://github.com/documentationfirst/manifesto) | Persistent documentation of intent and contracts, independent of implementation. Jason identified this as particularly close to the concept, without the compilation step. |
| [TanStack Oracles](https://tanstack.com/oracles) | Behavioral verification through executable models, and an example of an interchangeable verification approach. |
| [Lean](https://lean-lang.org/) | Mathematical verification where justified by the property and risk. |
| [Quint](https://quint.sh/) | State transitions and distributed-system behavior as candidates for executable modeling. |
| [FINOS CALM](https://calm.finos.org/) | Machine-readable architecture and relationships across system boundaries. |
| Git, pull requests and CI | Existing mechanisms for capturing decisions, collaborating, synchronizing and validating changes. |

The conversation also considered specification-driven development, spec-as-source tools such as Tessl, formal verification languages, AI compiler research and model-driven engineering. Jason challenged the relevance of older tooling assumptions in light of frontier model improvements. The resulting direction prioritizes human comprehension and durable system understanding, rather than adding structure merely to compensate for an unreliable coding model. The research survey was preliminary; no hands-on evaluation established a preferred toolchain.

## How the idea evolved

### 1. Precision on demand

Simple requests often need little more than natural-language intent. More difficult behaviors may require types, constraints, state models, or formal contracts. These refinements must be optional and preserve established decisions.

The analogy to gradual typing is important: a system can be useful before it is fully typed, and modeled and unmodeled portions can coexist.

*Precision and verification can evolve independently; these are examples, not mandatory stages.*

```mermaid
flowchart TD
    I["Natural-language intent"] --> T["Types and constraints"]
    T --> F["Formal contracts where useful"]
    H["Human observation"] --> R["Repeatable behavioral checks"]
    R --> P["Formal verification where useful"]
    I -.->|"Evaluate applicable behavior"| H
    T -.-> R
    F -.-> P
```

### 2. A system representation, not just a compiler

The discussion moved from a one-way compiler toward a persistent representation of capabilities, relationships, decisions and evidence. Compilation is one consumer of that representation. Extraction, synchronization, exploration and verification are others.

Jason emphasized that the important unit is the behavior of the product, which may span frontend and backend implementations, multiple repositories, services and external dependencies. High-level intent can be shared while detailed declarations remain near their implementation. A federated representation was proposed, but its storage and reference mechanics remain open.

*One possible composition across implementation boundaries:*

```mermaid
flowchart TD
    I["Shared product intent"] --> C["Product capability"]
    C --> D["Decisions and contracts"]
    C --> R["Relationships"]
    R --> F["Frontend repository"]
    R --> B["Backend repository"]
    R --> X["External service"]
    F --> E["Scoped evidence"]
    B --> E
    X -.->|"Observed behavior or assumptions"| E
```

### 3. Verification is independent and proportional

The appropriate verification depends on the behavior and the scope of the change. A visual change might require screenshots or a video; an interaction might require Playwright; concurrent state changes might benefit from an oracle or a formal model.

Jason identified the foundational case: a human says that the implementation looks good. A legacy system may have no other verification. This is a valid starting point. Add repeatable or automated verification when it becomes useful, rather than requiring a testing infrastructure before adopting Intent Kit.

Verification is itself a capability. Its implementation may evolve without changing what it is intended to establish. Different mechanisms provide different guarantees; they are not interchangeable merely because they return a pass result.

```mermaid
flowchart TD
    V["Verification capability"] --> H["Human review"]
    V --> T["Tests and browser automation"]
    V --> M["Executable behavioral model"]
    V --> P["Formal proof"]
    H --> E["Evidence with scope and revision"]
    T --> E
    M --> E
    P --> E
```

*Providers may compose; each contributes only the assurance it establishes.*

### 4. Decisions and evidence accumulate

Existing pull requests, discussions, source code and tests can contain the only explanation for a behavior. Preserve the origin and rationale of decisions and link evidence to the relevant version and scope.

AI should be allowed to maintain these artifacts. The concern is not that AI changes a document; it is that the underlying intent or verification obligation changes silently. Preserve meaning rather than immutable wording. Distinguish requirements from observations and inferences.

### 5. Synchronization and collaboration

Changes outside a modeled portion of a system can invalidate implicit assumptions, much as JavaScript changes can cause runtime failures in TypeScript consumers. Intent Kit should support synchronization per relevant pull request and periodically where appropriate, including changes in external dependencies.

Concurrent changes may conflict in intent even if Git detects no textual conflict. Reconcile intended behavior before reconciling implementation where possible. A semantic three-way merge and scope-aware verification were proposed as future capabilities. They must expose uncertainty rather than claim complete detection of implicit coupling.

```mermaid
flowchart TD
    U["Persistent understanding"] -->|"Implement or refine"| C["Code and dependencies"]
    C -->|"Extract observations"| U
    U --> V["Compare intent and observed behavior"]
    C --> V
    V --> D{"Possible drift?"}
    D -->|"Yes or uncertain"| R["Investigate and reconcile"]
    R --> U
    D -->|"No detected drift"| E["Record scoped evidence"]
```

### 6. Reflexivity

Jason recognized that verification, compilation and synchronization are themselves capabilities and that Intent Kit should be able to describe and validate its own development.

The project can therefore begin with its own Markdown documents and human review. Each new engineering capability can become another opportunity to apply the model. Self-description does not remove the need for independent evidence, explicit assumptions and a trusted foundation.

```mermaid
flowchart TD
    I["Intent Kit describes its own capabilities"] --> W["Apply them during development"]
    W --> V["Evaluate actual practices"]
    V --> E["Observations and evidence"]
    E --> R["Refine understanding or implementation"]
    R --> I
    T["Independent observations and trusted assumptions"] --> V
```

### 7. Start small and test against real architectures

The first README draft was too long and used pull requests as its main example. Jason requested a concise introduction with primitives first, an accessible but nontrivial example, and experiments across monoliths, monorepos, microservices and open-source projects with external dependencies.

The room reservation system was proposed as the reference domain: it supports familiar workflows, visual behavior, asynchronous notifications, concurrency and external calendar integration. It remains a provisional example. The longer design principles were separated into the manifesto.

The name Intent Kit was selected because the project is not necessarily a new programming language. Markdown and YAML are sufficient for the initial representation. The name leaves room for richer tooling without requiring a custom syntax or compiler.

## Ultimate end state

The aspiration is an engineering environment where a human or AI can understand and change a software system through a persistent, composable representation of its intent, capabilities, decisions, relationships, contracts, implementation, verification and evidence.

In that environment:

- A person can begin with a short statement of intent and increase precision only when necessary.
- An agent can implement or modify a capability across repositories and technologies while retaining existing decisions.
- A person can navigate a capability from product intent down to implementation detail and supporting evidence.
- The system can extract and reconcile knowledge from existing code and history, and detect potential drift when code changes independently.
- Verification can be human, visual, executable, formal, or a composition of methods appropriate to the change.
- Concurrent changes can be compared and reconciled at the intent level before implementation is reconciled.
- A review can focus on changes to behavior, affected capabilities and evidence while retaining access to the code.
- The representation can survive changes in models, frameworks, verification providers and implementation architecture.
- Intent Kit applies the same principles to itself.

An eventual compiler may synthesize implementations from this representation. Reconstruction from accumulated understanding is a useful experiment, not a guarantee. The ultimate objective is not maximum formalization or fully automated software development; it is durable, progressively verifiable human understanding of evolving software.

## First human verification

On December 11, 2026, Jason explicitly approved all four initial repository documents in the founding conversation. This is recorded as human acceptance of the initial project description and development direction, not as verification of a working implementation or proof of the design.

Reviewed baseline: [fad31ff](https://github.com/JasonMore/intent-kit/commit/fad31ff412c04eeb867c8da168a0cd89d59f1ad2).

| Artifact | Reviewed blob SHA |
| --- | --- |
| README.md | 7cfdd1a90eafa79807d5b3c36a4df8eab50c8f25 |
| AGENTS.md | 10c8c9906f7b258afca9e53a091cce6ec1cbd042 |
| docs/manifesto.md | fcdd4b44176be024ead0e34767fc47737bac16df |
| docs/experiments.md | 5bb4ec9ec84cdee9e6992ba51b9a843827e2272b |

Method: human approval. Result: accepted. Evidence: Jason's explicit statement in the founding conversation, recorded here with the reviewed revision. The original conversation is not published in this repository.

This genesis document is a subsequent historical summary and is not included in that approval. Future changes need their own applicable verification.
