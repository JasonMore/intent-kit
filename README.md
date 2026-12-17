# Intent Kit

A framework for describing, implementing, verifying, and evolving software systems through human and AI collaboration, with intent as the foundation and precision added as needed.

## Primitives

| Primitive | Purpose |
| --- | --- |
| Intent | What we want to accomplish. |
| Capability | Something a system can do. |
| Decision | A choice that defines behavior, including its rationale. |
| Relationship | How capabilities and systems interact. |
| Contract | A condition that must remain true. |
| Implementation | How a capability is realized. |
| Verification | How we evaluate a capability against its intent or contracts. |
| Evidence | Information supporting a decision, observation, or verification result. |

Primitives compose. Each can start as natural language and gain precision independently. Verification, compilation, and synchronization are themselves capabilities.

<img width="1269" height="1525" alt="image" src="https://github.com/user-attachments/assets/a62aec28-9321-4fc3-a572-c3d57aef6592" />


## Ecosystem

Intent Kit describes persistent system understanding. Other tools can provide interaction, storage, execution and verification. The following is a conceptual map, not a required stack or an implemented integration.

```mermaid
flowchart TD
    H["Human engineering direction<br/>Goals, decisions, priorities and authority"]
    subgraph UI["Collaboration and interaction"]
        direction LR
        C["Chopin"]
        S["Superego"]
        HV["Hive"]
    end
    subgraph IK["Intent Kit — persistent system understanding"]
        direction TB
        P["Intent · Capabilities · Decisions · Relationships<br/>Contracts · Implementation · Verification · Evidence"]
        subgraph STORE["Potential representation and persistence"]
            direction LR
            L["LLP"]
            R["Reforge"]
        end
        P --- STORE
    end
    T["Takeoff<br/>Agent orchestration and execution"]
    subgraph WORK["Implementation and verification"]
        direction LR
        CODE["Source code"]
        O["TanStack Oracles"]
        PD["PDD Kit / Verus"]
        PW["Playwright"]
    end
    H <--> UI
    UI <--> IK
    IK <--> T
    T <--> WORK
    click C href "https://githubnext.com/projects/chopin/"
    click S href "https://superego.githubnext.com/"
    click HV href "https://hive.githubnext.com/"
    click L href "https://github.com/ccheever/llp"
    click R href "https://reforge.build/"
    click O href "https://tanstack.com/oracles"
    click PD href "https://githubnext.com/projects/pdd-kit/"
    click PW href "https://playwright.dev/"
```

| Project | What it does | Potential relationship to Intent Kit |
| --- | --- | --- |
| [Chopin](https://githubnext.com/projects/chopin/) | Collaborative planning and decision-making with humans and agents. | Capture intent and decisions during collaboration. |
| [Superego](https://superego.githubnext.com/) | Desktop interface for coordinating coding agents and reviewing work. | Present understanding and support human direction and delegation. |
| [Hive](https://hive.githubnext.com/) | Workspace for projects, agent sessions and decisions requiring attention. | Present views of ongoing work and its relationships to intent. |
| [Intent Kit](https://github.com/JasonMore/intent-kit) | Framework for persistent, evolving system understanding. | Compose the eight primitives independently of particular tools. |
| [Linked Literate Programming (LLP)](https://github.com/ccheever/llp) | Linked design documents and reference discovery for agents. | Potential representation and navigation mechanism. |
| [Reforge](https://reforge.build/) | Experimental software forge and project collaboration environment. | Potential persistence and collaboration mechanism; exact mapping remains open. |
| Takeoff | Agent orchestration and execution. | Potential execution environment; no integration selected. |
| Source code | Executable realization of system behavior. | Implementation artifacts linked to intent and verification. |
| [TanStack Oracles](https://tanstack.com/oracles) | Compares implementation behavior against an independent executable model. | Behavioral verification provider. |
| [PDD Kit](https://githubnext.com/projects/pdd-kit/) / [Verus](https://github.com/verus-lang/verus) | Proof-driven development and formal verification for Rust. | Formal verification provider for suitable properties. |
| [Playwright](https://playwright.dev/) | Browser automation and interaction testing. | Empirical verification provider. |

The table provides direct links where public project references are available. Mermaid node links depend on renderer support.

## Example: Room reservations

Start with intent:

```yaml
capability: reserve-room
intent: Allow a person to reserve an available meeting room for a period of time.
```

A human or AI implements the capability. A human uses it and confirms that it behaves as intended. Record that verification and its evidence.

As the system evolves, add decisions, relationships, and precision where needed:

```yaml
capability: reserve-room
intent: Allow a person to reserve an available meeting room for a period of time.
decisions:
  - A person can cancel their own reservation.
  - Cancelled reservations make rooms available again.
relationships:
  - find-available-rooms
  - send-confirmation
  - synchronize-calendar
inputs:
  room: RoomId
  person: PersonId
  period: TimeRange
output: Reservation
contracts:
  - Confirmed reservations for the same room must not overlap.
verification:
  - method: human
    intent: Confirm the reservation experience.
  - method: visual
    intent: Evaluate the availability calendar.
  - method: playwright
    intent: Exercise the reservation workflow.
  - method: oracle
    intent: Evaluate reservation state transitions.
  - method: formal
    intent: Evaluate concurrent reservation safety.
```

The syntax is illustrative, not a required schema. The listed verification methods are proposals, not completed checks. A simple capability need not acquire all these refinements.

## How it works

- Start with intent and human verification. Add types, constraints, tests, or proofs when they provide value.
- Preserve decisions and evidence as the system evolves.
- Compose capabilities across repositories, services, packages, and external dependencies.
- Synchronize intent and implementation in both directions, including changes to unmodeled code.
- Detect and reconcile conflicting intent before reconciling implementations.
- Apply these principles to Intent Kit itself.

The objective is to make system understanding a durable engineering artifact. Compilation is one possible operation, not a prerequisite for adoption.

## Development

Intent Kit is in an early experimental phase. Markdown and YAML are sufficient to begin. No custom language, compiler, runtime, or verification platform is required.

- [Manifesto](docs/manifesto.md): principles and rationale.
- [Experiments](docs/experiments.md): reference systems and validation objectives.
- [Agent instructions](AGENTS.md): how to contribute.
- [Room reservations](examples/room-reservations/AGENTS.md): run the first reference application.

This repository is the first system described using Intent Kit. Its capabilities will evolve as the experiments demonstrate a need for them.
