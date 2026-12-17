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
